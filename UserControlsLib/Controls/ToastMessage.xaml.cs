using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Animation;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;

namespace UserControlsLib.Controls
{
    /// <summary>
    /// ToastMessage.xaml에 대한 상호 작용 논리
    /// </summary>
    public partial class ToastMessage : UserControl
    {
        public string Message
        {
            get => (string)GetValue(MessageProperty);
            set => SetValue(MessageProperty, value);
        }

        public static readonly DependencyProperty MessageProperty =
            DependencyProperty.Register(nameof(Message), typeof(string), typeof(ToastMessage), new PropertyMetadata(""));

        public void Show() => Visibility = Visibility.Visible;
        public void Hide() => Visibility = Visibility.Collapsed;

        public ToastMessage() => InitializeComponent();
    }
}
