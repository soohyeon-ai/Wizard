using System.Windows;
using System.Windows.Controls;
using HardwareWizard.ViewModels;

namespace HardwareWizard.Views
{
    /// <summary>
    /// HardwareSelectionView.xaml에 대한 상호 작용 논리
    /// </summary>
    public partial class HardwareSelectionView : UserControl
    {
        public HardwareSelectionView()
        {
            InitializeComponent();
            Loaded += HardwareSelectionView_Loaded;
        }

        private void HardwareSelectionView_Loaded(object sender, RoutedEventArgs e)
        {
            // View가 완전히 로드된 후 데이터 강제 새로고침
            if (DataContext is HardwareWizardViewModel viewModel)
            {
                // UI가 완전히 렌더링된 후 실행
                Dispatcher.BeginInvoke(new System.Action(() =>
                {
                    viewModel.RefreshUI();
                }), System.Windows.Threading.DispatcherPriority.Loaded);
            }
        }
    }
}

