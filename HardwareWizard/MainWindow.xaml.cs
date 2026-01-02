using System.Windows;
using HardwareWizard.ViewModels;

namespace HardwareWizard
{
    /// <summary>
    /// MainWindow.xaml에 대한 상호 작용 논리
    /// </summary>
    public partial class MainWindow : Window
    {
        public MainWindow()
        {
            // ViewModel을 먼저 생성하여 데이터 초기화
            DataContext = new HardwareWizardViewModel();
            
            InitializeComponent();
        }
    }
}

