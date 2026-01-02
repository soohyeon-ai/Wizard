using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Runtime.CompilerServices;
using System.Windows.Input;

namespace HardwareWizard.ViewModels
{
    /// <summary>
    /// 하드웨어 옵션 ViewModel (Selector용)
    /// </summary>
    public class HardwareOptionViewModel : INotifyPropertyChanged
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

        private string _name;
        public string Name
        {
            get => _name;
            set => SetProperty(ref _name, value);
        }

        private bool _isChecked;
        public bool IsChecked
        {
            get => _isChecked;
            set
            {
                if (SetProperty(ref _isChecked, value))
                {
                    if (!value)
                    {
                        Quantity = 0;
                    }
                    else if (Quantity == 0)
                    {
                        Quantity = 1;
                    }
                }
            }
        }

        private ObservableCollection<string> _versions;
        public ObservableCollection<string> Versions
        {
            get => _versions;
            set => SetProperty(ref _versions, value);
        }

        private string _selectedVersion;
        public string SelectedVersion
        {
            get => _selectedVersion;
            set => SetProperty(ref _selectedVersion, value);
        }

        private int _quantity;
        public int Quantity
        {
            get => _quantity;
            set => SetProperty(ref _quantity, value);
        }

        #endregion

        #region Commands

        public ICommand IncrementCommand { get; }
        public ICommand DecrementCommand { get; }

        #endregion

        #region Constructor

        public HardwareOptionViewModel()
        {
            IncrementCommand = new RelayCommand(OnIncrement, CanIncrement);
            DecrementCommand = new RelayCommand(OnDecrement, CanDecrement);
        }

        #endregion

        #region Command Methods

        private void OnIncrement()
        {
            if (Quantity < 99)
            {
                Quantity++;
            }
        }

        private bool CanIncrement()
        {
            return IsChecked && Quantity < 99;
        }

        private void OnDecrement()
        {
            if (Quantity > 0)
            {
                Quantity--;
            }
        }

        private bool CanDecrement()
        {
            return IsChecked && Quantity > 0;
        }

        #endregion
    }
}

