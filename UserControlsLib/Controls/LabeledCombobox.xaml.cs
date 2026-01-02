using System.Collections;
using System.Windows;
using System.Windows.Controls;
using UserControlsLib.Helpers;

namespace UserControlsLib.Controls
{
    /// <summary>
    /// LabeledCombobox.xaml에 대한 상호 작용 논리
    /// </summary>
    public partial class LabeledComboBox : UserControl
    {
        public LabeledComboBox()
        {
            InitializeComponent();
        }

        public static readonly DependencyProperty LabelProperty =
            DependencyProperty.Register("Label", typeof(string), typeof(LabeledComboBox), new PropertyMetadata(""));

        public static readonly DependencyProperty SubLabelProperty =
            DependencyProperty.Register("SubLabel", typeof(string), typeof(LabeledComboBox), new PropertyMetadata(""));

        public static readonly DependencyProperty ItemsSourceProperty =
            DependencyProperty.Register("ItemsSource", typeof(IEnumerable), typeof(LabeledComboBox), new PropertyMetadata(null));

        public static readonly DependencyProperty SelectedItemProperty =
            DependencyProperty.Register("SelectedItem", typeof(object), typeof(LabeledComboBox), new PropertyMetadata(null));

        public static readonly DependencyProperty ComboBoxPositionProperty =
            DependencyProperty.Register("ComboBoxPosition", typeof(string), typeof(LabeledComboBox), new PropertyMetadata("Bottom"));

        public static readonly DependencyProperty ComboBoxWidthProperty =
            DependencyProperty.Register("ComboBoxWidth", typeof(double), typeof(LabeledComboBox), new PropertyMetadata(double.NaN));

        public static readonly DependencyProperty ComboBoxHeightProperty =
            DependencyProperty.Register("ComboBoxHeight", typeof(double), typeof(LabeledComboBox), new PropertyMetadata(double.NaN));

        public static readonly DependencyProperty ComboBoxAlignmentProperty =
            DependencyProperty.Register("ComboBoxAlignment", typeof(HorizontalAlignment), typeof(LabeledComboBox), new PropertyMetadata(HorizontalAlignment.Stretch));

        public static readonly DependencyProperty ComboBoxVerticalAlignmentProperty =
            DependencyProperty.Register("ComboBoxVerticalAlignment", typeof(VerticalAlignment), typeof(LabeledComboBox), new PropertyMetadata(VerticalAlignment.Center));

        public static readonly DependencyProperty LabelAlignmentProperty =
            DependencyProperty.Register("LabelAlignment", typeof(HorizontalAlignment), typeof(LabeledComboBox), new PropertyMetadata(HorizontalAlignment.Left));

        public static readonly DependencyProperty LabelVerticalAlignmentProperty =
            DependencyProperty.Register("LabelVerticalAlignment", typeof(VerticalAlignment), typeof(LabeledComboBox), new PropertyMetadata(VerticalAlignment.Center));

        public static readonly DependencyProperty LabelFontSizeProperty =
            DependencyProperty.Register("LabelFontSize", typeof(double), typeof(LabeledComboBox), new PropertyMetadata(12.0));

        public static readonly DependencyProperty LabelFontWeightProperty =
            DependencyProperty.Register("LabelFontWeight", typeof(FontWeight), typeof(LabeledComboBox), new PropertyMetadata(FontWeights.Normal));

        public static readonly DependencyProperty IsInvalidProperty =
            DependencyProperty.Register("IsInvalid", typeof(bool), typeof(LabeledComboBox), new PropertyMetadata(false));

        // 각 속성의 C# Wrapper
        public string Label { get => (string)GetValue(LabelProperty); set => SetValue(LabelProperty, value); }
        public string SubLabel { get => (string)GetValue(SubLabelProperty); set => SetValue(SubLabelProperty, value); }
        public IEnumerable ItemsSource { get => (IEnumerable)GetValue(ItemsSourceProperty); set => SetValue(ItemsSourceProperty, value); }
        public object SelectedItem { get => GetValue(SelectedItemProperty); set => SetValue(SelectedItemProperty, value); }
        public string ComboBoxPosition { get => (string)GetValue(ComboBoxPositionProperty); set => SetValue(ComboBoxPositionProperty, value); }
        public double ComboBoxWidth { get => (double)GetValue(ComboBoxWidthProperty); set => SetValue(ComboBoxWidthProperty, value); }
        public double ComboBoxHeight { get => (double)GetValue(ComboBoxHeightProperty); set => SetValue(ComboBoxHeightProperty, value); }
        public HorizontalAlignment ComboBoxAlignment { get => (HorizontalAlignment)GetValue(ComboBoxAlignmentProperty); set => SetValue(ComboBoxAlignmentProperty, value); }
        public VerticalAlignment ComboBoxVerticalAlignment { get => (VerticalAlignment)GetValue(ComboBoxVerticalAlignmentProperty); set => SetValue(ComboBoxVerticalAlignmentProperty, value); }
        public HorizontalAlignment LabelAlignment { get => (HorizontalAlignment)GetValue(LabelAlignmentProperty); set => SetValue(LabelAlignmentProperty, value); }
        public VerticalAlignment LabelVerticalAlignment { get => (VerticalAlignment)GetValue(LabelVerticalAlignmentProperty); set => SetValue(LabelVerticalAlignmentProperty, value); }
        public double LabelFontSize { get => (double)GetValue(LabelFontSizeProperty); set => SetValue(LabelFontSizeProperty, value); }
        public FontWeight LabelFontWeight { get => (FontWeight)GetValue(LabelFontWeightProperty); set => SetValue(LabelFontWeightProperty, value); }
        public bool IsInvalid { get => (bool)GetValue(IsInvalidProperty); set => SetValue(IsInvalidProperty, value); }
    }

}
