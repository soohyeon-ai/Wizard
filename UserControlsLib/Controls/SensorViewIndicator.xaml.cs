using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Media;

namespace UserControlsLib.Controls
{
    public enum IndicatorPosition
    {
        Sero,
        Garo
    }

    public enum SensorStatus
    {
        Normal,     // #21C457 (초록색)
        Warning,    // #F44336 (빨간색)
        Unknown     // Gray400 (회색)
    }

    public partial class SensorViewIndicator : UserControl
    {
        public SensorViewIndicator()
        {
            InitializeComponent();
        }

        public static readonly DependencyProperty StatusProperty =
            DependencyProperty.Register(nameof(Status), typeof(SensorStatus), typeof(SensorViewIndicator), 
                new PropertyMetadata(SensorStatus.Unknown, OnStatusChanged));

        public SensorStatus Status
        {
            get => (SensorStatus)GetValue(StatusProperty);
            set => SetValue(StatusProperty, value);
        }

        private static void OnStatusChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            var control = (SensorViewIndicator)d;
            var status = (SensorStatus)e.NewValue;
            
            switch (status)
            {
                case SensorStatus.Normal:
                    control.Fill = new SolidColorBrush((Color)ColorConverter.ConvertFromString("#21C457"));
                    break;
                case SensorStatus.Warning:
                    control.Fill = new SolidColorBrush((Color)ColorConverter.ConvertFromString("#F44336"));
                    break;
                case SensorStatus.Unknown:
                    control.Fill = new SolidColorBrush((Color)ColorConverter.ConvertFromString("#BDBDBD")); // Gray400
                    break;
            }
        }

        public static readonly DependencyProperty FillProperty =
            DependencyProperty.Register(nameof(Fill), typeof(Brush), typeof(SensorViewIndicator), new PropertyMetadata(Brushes.LightGray));

        public Brush Fill
        {
            get => (Brush)GetValue(FillProperty);
            set => SetValue(FillProperty, value);
        }

        public static readonly DependencyProperty LabelProperty =
            DependencyProperty.Register(nameof(Label), typeof(string), typeof(SensorViewIndicator), new PropertyMetadata(""));

        public string Label
        {
            get => (string)GetValue(LabelProperty);
            set => SetValue(LabelProperty, value);
        }

        public static readonly DependencyProperty LabelTextAlignmentProperty =
            DependencyProperty.Register(nameof(LabelTextAlignment), typeof(TextAlignment), typeof(SensorViewIndicator), new PropertyMetadata(TextAlignment.Center));

        public TextAlignment LabelTextAlignment
        {
            get => (TextAlignment)GetValue(LabelTextAlignmentProperty);
            set => SetValue(LabelTextAlignmentProperty, value);
        }

        public static readonly DependencyProperty LabelHorizontalAlignmentProperty =
            DependencyProperty.Register(nameof(LabelHorizontalAlignment), typeof(HorizontalAlignment), typeof(SensorViewIndicator), new PropertyMetadata(HorizontalAlignment.Center));

        public HorizontalAlignment LabelHorizontalAlignment
        {
            get => (HorizontalAlignment)GetValue(LabelHorizontalAlignmentProperty);
            set => SetValue(LabelHorizontalAlignmentProperty, value);
        }

        public static readonly DependencyProperty LabelMarginProperty =
            DependencyProperty.Register(nameof(LabelMargin), typeof(Thickness), typeof(SensorViewIndicator), 
                new PropertyMetadata(new Thickness(0, 4, 0, 0)));

        public Thickness LabelMargin
        {
            get => (Thickness)GetValue(LabelMarginProperty);
            set => SetValue(LabelMarginProperty, value);
        }

        public static readonly DependencyProperty EllipseWidthProperty =
            DependencyProperty.Register(nameof(EllipseWidth), typeof(double), typeof(SensorViewIndicator), new PropertyMetadata(16.0));

        public double EllipseWidth
        {
            get => (double)GetValue(EllipseWidthProperty);
            set => SetValue(EllipseWidthProperty, value);
        }

        public static readonly DependencyProperty EllipseHeightProperty =
            DependencyProperty.Register(nameof(EllipseHeight), typeof(double), typeof(SensorViewIndicator), new PropertyMetadata(16.0));

        public double EllipseHeight
        {
            get => (double)GetValue(EllipseHeightProperty);
            set => SetValue(EllipseHeightProperty, value);
        }

        public static readonly DependencyProperty IndicatorPositionProperty =
            DependencyProperty.Register(nameof(IndicatorPosition), typeof(IndicatorPosition), typeof(SensorViewIndicator), new PropertyMetadata(IndicatorPosition.Sero));

        public IndicatorPosition IndicatorPosition
        {
            get => (IndicatorPosition)GetValue(IndicatorPositionProperty);
            set => SetValue(IndicatorPositionProperty, value);
        }
    }
}
