using System.ComponentModel;
using System.Runtime.CompilerServices;
using HardwareWizard.Models;

namespace HardwareWizard.ViewModels
{
    /// <summary>
    /// 하드웨어 항목 ViewModel
    /// </summary>
    public class HardwareViewModel : INotifyPropertyChanged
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

        private int _index;
        public int Index
        {
            get => _index;
            set => SetProperty(ref _index, value);
        }

        private int _typeIndex;
        public int TypeIndex
        {
            get => _typeIndex;
            set => SetProperty(ref _typeIndex, value);
        }

        private string _name;
        public string Name
        {
            get => _name;
            set => SetProperty(ref _name, value);
        }

        private string _version;
        public string Version
        {
            get => _version;
            set => SetProperty(ref _version, value);
        }

        private HardwareType _type;
        public HardwareType Type
        {
            get => _type;
            set => SetProperty(ref _type, value);
        }

        private bool _isSelected;
        public bool IsSelected
        {
            get => _isSelected;
            set => SetProperty(ref _isSelected, value);
        }

        // Config Properties (Controller)
        private string _ip = "127.0.0.1";
        public string IP
        {
            get => _ip;
            set => SetProperty(ref _ip, value);
        }

        private string _port = "701";
        public string Port
        {
            get => _port;
            set => SetProperty(ref _port, value);
        }

        private int _axisCount = 5;
        public int AxisCount
        {
            get => _axisCount;
            set => SetProperty(ref _axisCount, value);
        }

        private int _inputCount = 32;
        public int InputCount
        {
            get => _inputCount;
            set => SetProperty(ref _inputCount, value);
        }

        private int _outputCount = 32;
        public int OutputCount
        {
            get => _outputCount;
            set => SetProperty(ref _outputCount, value);
        }

        // Config Properties (Camera)
        private int _cameraIndex = 0;
        public int CameraIndex
        {
            get => _cameraIndex;
            set => SetProperty(ref _cameraIndex, value);
        }

        // Config Properties (Light, ZoomLens, Turret)
        private string _portName = "COM1";
        public string PortName
        {
            get => _portName;
            set => SetProperty(ref _portName, value);
        }

        // Config Properties (FDC)
        private string _fdcType = "None";
        public string FDCType
        {
            get => _fdcType;
            set => SetProperty(ref _fdcType, value);
        }

        private int _digit = 0;
        public int Digit
        {
            get => _digit;
            set => SetProperty(ref _digit, value);
        }

        private int _min = 0;
        public int Min
        {
            get => _min;
            set => SetProperty(ref _min, value);
        }

        private int _max = 0;
        public int Max
        {
            get => _max;
            set => SetProperty(ref _max, value);
        }

        #endregion
    }
}

