using System.Windows;
using System.Windows.Controls;
using UserControlsLib.Helpers;

namespace UserControlsLib.Controls
{
    public enum TextBoxPosition
    {
        Bottom,
        Right
    }

    public partial class LabeledTextBox : UserControl
    {
        public LabeledTextBox()
        {
            InitializeComponent();
        }

        // ───── Label ─────
        public static readonly DependencyProperty LabelProperty =
            DependencyProperty.Register(nameof(Label), typeof(string), typeof(LabeledTextBox), new PropertyMetadata(string.Empty));

        public string Label
        {
            get => (string)GetValue(LabelProperty);
            set => SetValue(LabelProperty, value);
        }

        public static readonly DependencyProperty LabelAlignmentProperty =
            DependencyProperty.Register(nameof(LabelAlignment), typeof(HorizontalAlignment), typeof(LabeledTextBox), new PropertyMetadata(HorizontalAlignment.Left));

        public HorizontalAlignment LabelAlignment
        {
            get => (HorizontalAlignment)GetValue(LabelAlignmentProperty);
            set => SetValue(LabelAlignmentProperty, value);
        }

        public static readonly DependencyProperty LabelVerticalAlignmentProperty =
            DependencyProperty.Register(nameof(LabelVerticalAlignment), typeof(VerticalAlignment), typeof(LabeledTextBox), new PropertyMetadata(VerticalAlignment.Center));

        public VerticalAlignment LabelVerticalAlignment
        {
            get => (VerticalAlignment)GetValue(LabelVerticalAlignmentProperty);
            set => SetValue(LabelVerticalAlignmentProperty, value);
        }

        public static readonly DependencyProperty LabelFontSizeProperty =
            DependencyProperty.Register(nameof(LabelFontSize), typeof(double), typeof(LabeledTextBox), new PropertyMetadata(12.0));

        public double LabelFontSize
        {
            get => (double)GetValue(LabelFontSizeProperty);
            set => SetValue(LabelFontSizeProperty, value);
        }

        public static readonly DependencyProperty LabelFontWeightProperty =
            DependencyProperty.Register(nameof(LabelFontWeight), typeof(FontWeight), typeof(LabeledTextBox), new PropertyMetadata(FontWeights.Normal));

        public FontWeight LabelFontWeight
        {
            get => (FontWeight)GetValue(LabelFontWeightProperty);
            set => SetValue(LabelFontWeightProperty, value);
        }

        // ───── SubLabel ─────
        public static readonly DependencyProperty SubLabelProperty =
            DependencyProperty.Register(nameof(SubLabel), typeof(string), typeof(LabeledTextBox), new PropertyMetadata(string.Empty));

        public string SubLabel
        {
            get => (string)GetValue(SubLabelProperty);
            set => SetValue(SubLabelProperty, value);
        }

        // ───── TextBox ─────
        public static readonly DependencyProperty TextProperty =
            DependencyProperty.Register(nameof(Text), typeof(string), typeof(LabeledTextBox),
                new FrameworkPropertyMetadata(string.Empty, FrameworkPropertyMetadataOptions.BindsTwoWayByDefault));

        public string Text
        {
            get => (string)GetValue(TextProperty);
            set => SetValue(TextProperty, value);
        }

        public static readonly DependencyProperty TextBoxWidthProperty =
            DependencyProperty.Register(nameof(TextBoxWidth), typeof(double), typeof(LabeledTextBox), new PropertyMetadata(double.NaN));

        public double TextBoxWidth
        {
            get => (double)GetValue(TextBoxWidthProperty);
            set => SetValue(TextBoxWidthProperty, value);
        }

        public static readonly DependencyProperty TextBoxHeightProperty =
            DependencyProperty.Register(nameof(TextBoxHeight), typeof(double), typeof(LabeledTextBox), new PropertyMetadata(double.NaN));

        public double TextBoxHeight
        {
            get => (double)GetValue(TextBoxHeightProperty);
            set => SetValue(TextBoxHeightProperty, value);
        }

        public static readonly DependencyProperty TextBoxAlignmentProperty =
            DependencyProperty.Register(nameof(TextBoxAlignment), typeof(HorizontalAlignment), typeof(LabeledTextBox), new PropertyMetadata(HorizontalAlignment.Left));

        public HorizontalAlignment TextBoxAlignment
        {
            get => (HorizontalAlignment)GetValue(TextBoxAlignmentProperty);
            set => SetValue(TextBoxAlignmentProperty, value);
        }

        public static readonly DependencyProperty TextAlignmentProperty =
            DependencyProperty.Register(nameof(TextAlignment), typeof(TextAlignment), typeof(LabeledTextBox), new PropertyMetadata(TextAlignment.Left));

        public TextAlignment TextAlignment
        {
            get => (TextAlignment)GetValue(TextAlignmentProperty);
            set => SetValue(TextAlignmentProperty, value);
        }

        public static readonly DependencyProperty TextColorProperty =
            DependencyProperty.Register(nameof(TextColor), typeof(string), typeof(LabeledTextBox), new PropertyMetadata("Gray600"));

        public string TextColor
        {
            get => (string)GetValue(TextColorProperty);
            set => SetValue(TextColorProperty, value);
        }

        public static readonly DependencyProperty PlaceholderTextProperty =
            DependencyProperty.Register(nameof(PlaceholderText), typeof(string), typeof(LabeledTextBox), 
                new PropertyMetadata(string.Empty, OnPlaceholderTextChanged));

        public string PlaceholderText
        {
            get => (string)GetValue(PlaceholderTextProperty);
            set => SetValue(PlaceholderTextProperty, value);
        }

        private static void OnPlaceholderTextChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            if (d is LabeledTextBox control)
            {
                var textBox = control.FindName("textBox") as TextBox;
                if (textBox != null)
                {
                    TextBoxHelper.SetPlaceholder(textBox, e.NewValue as string);
                }
            }
        }

        // ───── 배치 설정 ─────
        public static readonly DependencyProperty TextBoxPositionProperty =
            DependencyProperty.Register(nameof(TextBoxPosition), typeof(TextBoxPosition), typeof(LabeledTextBox), new PropertyMetadata(TextBoxPosition.Bottom));

        public TextBoxPosition TextBoxPosition
        {
            get => (TextBoxPosition)GetValue(TextBoxPositionProperty);
            set => SetValue(TextBoxPositionProperty, value);
        }
    }
}