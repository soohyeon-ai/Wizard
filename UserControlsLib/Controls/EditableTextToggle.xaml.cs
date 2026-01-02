using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;

namespace UserControlsLib.Controls
{
    public partial class EditableTextToggle : UserControl
    {
        public EditableTextToggle()
        {
            InitializeComponent();
        }

        public static readonly DependencyProperty TextProperty =
            DependencyProperty.Register(
                nameof(Text),
                typeof(string),
                typeof(EditableTextToggle),
                new FrameworkPropertyMetadata(string.Empty, FrameworkPropertyMetadataOptions.BindsTwoWayByDefault));

        public string Text
        {
            get => (string)GetValue(TextProperty);
            set => SetValue(TextProperty, value);
        }

        public static readonly DependencyProperty IsEditingProperty =
            DependencyProperty.Register(
                nameof(IsEditing),
                typeof(bool),
                typeof(EditableTextToggle),
                new PropertyMetadata(false));

        public bool IsEditing
        {
            get => (bool)GetValue(IsEditingProperty);
            set => SetValue(IsEditingProperty, value);
        }

        // FontFamily 속성
        public static readonly DependencyProperty CustomFontFamilyProperty =
            DependencyProperty.Register(
                nameof(CustomFontFamily),
                typeof(FontFamily),
                typeof(EditableTextToggle),
                new PropertyMetadata(null));

        public FontFamily CustomFontFamily
        {
            get => (FontFamily)GetValue(CustomFontFamilyProperty);
            set => SetValue(CustomFontFamilyProperty, value);
        }

        // FontSize 속성
        public static readonly DependencyProperty CustomFontSizeProperty =
            DependencyProperty.Register(
                nameof(CustomFontSize),
                typeof(double),
                typeof(EditableTextToggle),
                new PropertyMetadata(12.0));

        public double CustomFontSize
        {
            get => (double)GetValue(CustomFontSizeProperty);
            set => SetValue(CustomFontSizeProperty, value);
        }

        // FontWeight 속성
        public static readonly DependencyProperty CustomFontWeightProperty =
            DependencyProperty.Register(
                nameof(CustomFontWeight),
                typeof(FontWeight),
                typeof(EditableTextToggle),
                new PropertyMetadata(FontWeights.Normal));

        public FontWeight CustomFontWeight
        {
            get => (FontWeight)GetValue(CustomFontWeightProperty);
            set => SetValue(CustomFontWeightProperty, value);
        }
    }
} 