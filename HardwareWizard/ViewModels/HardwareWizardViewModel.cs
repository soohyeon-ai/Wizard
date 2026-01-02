using System;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Linq;
using System.Runtime.CompilerServices;
using System.Windows.Input;
using HardwareWizard.Models;

namespace HardwareWizard.ViewModels
{
    /// <summary>
    /// Hardware Wizard 메인 ViewModel
    /// </summary>
    public class HardwareWizardViewModel : INotifyPropertyChanged
    {
        #region INotifyPropertyChanged

        public event PropertyChangedEventHandler PropertyChanged;

        protected void OnPropertyChanged([CallerMemberName] string propertyName = null)
        {
            PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(propertyName));
        }

        protected bool SetProperty<T>(ref T field, T value, [CallerMemberName] string propertyName = null)
        {
            if (Equals(field, value)) return false;
            field = value;
            OnPropertyChanged(propertyName);
            return true;
        }

        #endregion

        #region Properties

        private HardwareType _selectedHardwareType;
        public HardwareType SelectedHardwareType
        {
            get => _selectedHardwareType;
            set
            {
                if (SetProperty(ref _selectedHardwareType, value))
                {
                    LoadHardwareOptions();
                    UpdateFilteredList();
                    OnPropertyChanged(nameof(IsControllerSelected));
                    OnPropertyChanged(nameof(IsCameraSelected));
                    OnPropertyChanged(nameof(IsLightSelected));
                    OnPropertyChanged(nameof(IsFDCSelected));
                    OnPropertyChanged(nameof(IsZoomLensOrTurretSelected));
                }
            }
        }

        public ObservableCollection<HardwareOptionViewModel> HardwareOptions { get; set; }
        public ObservableCollection<HardwareViewModel> HardwareList { get; set; }
        
        // 현재 선택된 타입의 하드웨어만 필터링
        public ObservableCollection<HardwareViewModel> FilteredHardwareList { get; set; }

        private HardwareViewModel _selectedHardware;
        public HardwareViewModel SelectedHardware
        {
            get => _selectedHardware;
            set => SetProperty(ref _selectedHardware, value);
        }

        // Hardware Type Check Properties
        public bool IsControllerSelected => SelectedHardwareType == HardwareType.Controller;
        public bool IsCameraSelected => SelectedHardwareType == HardwareType.Camera;
        public bool IsLightSelected => SelectedHardwareType == HardwareType.Light;
        public bool IsFDCSelected => SelectedHardwareType == HardwareType.FDC;
        public bool IsZoomLensOrTurretSelected => 
            SelectedHardwareType == HardwareType.ZoomLens || 
            SelectedHardwareType == HardwareType.Turret;

        #endregion

        #region Commands

        public ICommand ChangeTabCommand { get; }
        public ICommand AddHardwareCommand { get; }
        public ICommand SelectHardwareCommand { get; }
        public ICommand DeleteHardwareCommand { get; }
        public ICommand SaveCommand { get; }
        public ICommand AutoSearchCommand { get; }

        #endregion

        #region Constructor

        public HardwareWizardViewModel()
        {
            // Initialize Collections
            HardwareOptions = new ObservableCollection<HardwareOptionViewModel>();
            HardwareList = new ObservableCollection<HardwareViewModel>();
            FilteredHardwareList = new ObservableCollection<HardwareViewModel>();
            
            // HardwareList 변경 시 자동으로 필터링 업데이트
            HardwareList.CollectionChanged += (s, e) => UpdateFilteredList();

            // Initialize Commands
            ChangeTabCommand = new RelayCommand<string>(OnChangeTab);
            AddHardwareCommand = new RelayCommand(OnAddHardware);
            SelectHardwareCommand = new RelayCommand<HardwareViewModel>(OnSelectHardware);
            DeleteHardwareCommand = new RelayCommand<HardwareViewModel>(OnDeleteHardware);
            SaveCommand = new RelayCommand(OnSave);
            AutoSearchCommand = new RelayCommand(OnAutoSearch);

            // Set Default
            SelectedHardwareType = HardwareType.Controller;
        }

        #endregion

        #region Command Methods

        private void OnChangeTab(string hardwareType)
        {
            if (Enum.TryParse<HardwareType>(hardwareType, out var type))
            {
                SelectedHardwareType = type;
            }
        }

        private void OnAddHardware()
        {
            foreach (var option in HardwareOptions)
            {
                if (option.IsChecked && option.Quantity > 0)
                {
                    // 현재 타입의 하드웨어 개수 계산
                    int typeCount = HardwareList.Count(h => h.Type == SelectedHardwareType);
                    
                    for (int i = 0; i < option.Quantity; i++)
                    {
                        var hardware = new HardwareViewModel
                        {
                            Index = HardwareList.Count + 1,
                            TypeIndex = typeCount + i + 1,
                            Name = option.Name,
                            Version = option.SelectedVersion,
                            Type = SelectedHardwareType
                        };
                        HardwareList.Add(hardware);
                    }
                    
                    // Reset
                    option.IsChecked = false;
                    option.Quantity = 0;
                }
            }
        }

        private void OnSelectHardware(HardwareViewModel hardware)
        {
            // Deselect all
            foreach (var item in HardwareList)
            {
                item.IsSelected = false;
            }
            
            // Select current
            if (hardware != null)
            {
                hardware.IsSelected = true;
                SelectedHardware = hardware;
            }
        }

        private void OnDeleteHardware(HardwareViewModel hardware)
        {
            if (hardware != null)
            {
                var deletedType = hardware.Type;
                HardwareList.Remove(hardware);
                
                if (SelectedHardware == hardware)
                {
                    SelectedHardware = null;
                }
                
                // Re-index all hardware
                for (int i = 0; i < HardwareList.Count; i++)
                {
                    HardwareList[i].Index = i + 1;
                }
                
                // Re-index by type
                var groupedByType = HardwareList.GroupBy(h => h.Type);
                foreach (var group in groupedByType)
                {
                    int typeIndex = 1;
                    foreach (var hw in group)
                    {
                        hw.TypeIndex = typeIndex++;
                    }
                }
            }
        }

        private void OnSave()
        {
            System.Windows.MessageBox.Show("설정이 저장되었습니다!", "저장 완료", 
                System.Windows.MessageBoxButton.OK, System.Windows.MessageBoxImage.Information);
        }

        private void OnAutoSearch()
        {
            System.Windows.MessageBox.Show("자동 검색 기능이 실행됩니다.", "자동 검색", 
                System.Windows.MessageBoxButton.OK, System.Windows.MessageBoxImage.Information);
        }

        #endregion

        #region Helper Methods

        /// <summary>
        /// UI를 강제로 새로고침 (초기 로드 시 사용)
        /// </summary>
        public void RefreshUI()
        {
            LoadHardwareOptions();
            UpdateFilteredList();
        }

        private void LoadHardwareOptions()
        {
            HardwareOptions.Clear();

            var optionsData = HardwareOptionsData.GetOptions(SelectedHardwareType);
            
            foreach (var data in optionsData)
            {
                HardwareOptions.Add(new HardwareOptionViewModel
                {
                    Name = data.Name,
                    Versions = new ObservableCollection<string>(data.Versions),
                    SelectedVersion = data.Versions[0],
                    IsChecked = false,
                    Quantity = 0
                });
            }
            
            // 명시적으로 UI 업데이트 알림
            OnPropertyChanged(nameof(HardwareOptions));
        }
        
        private void UpdateFilteredList()
        {
            FilteredHardwareList.Clear();
            
            // 현재 선택된 타입의 하드웨어만 필터링
            var filtered = HardwareList.Where(h => h.Type == SelectedHardwareType);
            
            foreach (var hardware in filtered)
            {
                FilteredHardwareList.Add(hardware);
            }
            
            OnPropertyChanged(nameof(FilteredHardwareList));
        }

        #endregion
    }

    #region RelayCommand

    public class RelayCommand : ICommand
    {
        private readonly Action _execute;
        private readonly Func<bool> _canExecute;

        public RelayCommand(Action execute, Func<bool> canExecute = null)
        {
            _execute = execute ?? throw new ArgumentNullException(nameof(execute));
            _canExecute = canExecute;
        }

        public event EventHandler CanExecuteChanged
        {
            add { CommandManager.RequerySuggested += value; }
            remove { CommandManager.RequerySuggested -= value; }
        }

        public bool CanExecute(object parameter) => _canExecute == null || _canExecute();
        public void Execute(object parameter) => _execute();
    }

    public class RelayCommand<T> : ICommand
    {
        private readonly Action<T> _execute;
        private readonly Func<T, bool> _canExecute;

        public RelayCommand(Action<T> execute, Func<T, bool> canExecute = null)
        {
            _execute = execute ?? throw new ArgumentNullException(nameof(execute));
            _canExecute = canExecute;
        }

        public event EventHandler CanExecuteChanged
        {
            add { CommandManager.RequerySuggested += value; }
            remove { CommandManager.RequerySuggested -= value; }
        }

        public bool CanExecute(object parameter) => _canExecute == null || _canExecute((T)parameter);
        public void Execute(object parameter) => _execute((T)parameter);
    }

    #endregion
}

