using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;

namespace UserControlsLib.Controls
{
    public partial class ToggleTextButton : UserControl
    {
        public ToggleTextButton()
        {
            InitializeComponent();
        }

        public static readonly DependencyProperty OnTextProperty =
            DependencyProperty.Register("OnText", typeof(string), typeof(ToggleTextButton), new PropertyMetadata("ON"));

        public static readonly DependencyProperty OffTextProperty =
            DependencyProperty.Register("OffText", typeof(string), typeof(ToggleTextButton), new PropertyMetadata("OFF"));

        public static readonly DependencyProperty IconProperty =
            DependencyProperty.Register("Icon", typeof(object), typeof(ToggleTextButton), new PropertyMetadata(null));

        public static readonly DependencyProperty OnImageProperty =
            DependencyProperty.Register("OnImage", typeof(object), typeof(ToggleTextButton), new PropertyMetadata(null));

        public static readonly DependencyProperty OffImageProperty =
            DependencyProperty.Register("OffImage", typeof(object), typeof(ToggleTextButton), new PropertyMetadata(null));

        public static readonly DependencyProperty OnImageSourceProperty =
            DependencyProperty.Register("OnImageSource", typeof(string), typeof(ToggleTextButton), new PropertyMetadata(null));

        public static readonly DependencyProperty OffImageSourceProperty =
            DependencyProperty.Register("OffImageSource", typeof(string), typeof(ToggleTextButton), new PropertyMetadata(null));

        public static readonly DependencyProperty IsCheckedProperty =
            DependencyProperty.Register("IsChecked", typeof(bool?), typeof(ToggleTextButton), new FrameworkPropertyMetadata(false, FrameworkPropertyMetadataOptions.BindsTwoWayByDefault));

        public string OnText
        {
            get => (string)GetValue(OnTextProperty);
            set => SetValue(OnTextProperty, value);
        }

        public string OffText
        {
            get => (string)GetValue(OffTextProperty);
            set => SetValue(OffTextProperty, value);
        }

        public object Icon
        {
            get => GetValue(IconProperty);
            set => SetValue(IconProperty, value);
        }

        public object OnImage
        {
            get => GetValue(OnImageProperty);
            set => SetValue(OnImageProperty, value);
        }

        public object OffImage
        {
            get => GetValue(OffImageProperty);
            set => SetValue(OffImageProperty, value);
        }

        public string OnImageSource
        {
            get => (string)GetValue(OnImageSourceProperty);
            set => SetValue(OnImageSourceProperty, value);
        }

        public string OffImageSource
        {
            get => (string)GetValue(OffImageSourceProperty);
            set => SetValue(OffImageSourceProperty, value);
        }

        public bool? IsChecked
        {
            get => (bool?)GetValue(IsCheckedProperty);
            set => SetValue(IsCheckedProperty, value);
        }

    }
} 