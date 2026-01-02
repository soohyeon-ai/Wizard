using System;
using System.Windows;
using System.Windows.Controls;

namespace UserControlsLib1.Styles.Usercontrol
{
    /// <summary>
    /// NumberInput UserControl
    /// 
    /// 신규 UserControl 제안 - UserControlsLib1 추가 권장
    /// 
    /// 기능:
    /// - Up/Down 버튼으로 숫자 증감
    /// - Min/Max 범위 제한
    /// - IsEnabled 상태에 따른 UI 변경
    /// - TwoWay 바인딩 지원
    /// 
    /// 사용 예시:
    /// <local:NumberInput 
    ///     Value="{Binding Quantity, Mode=TwoWay}"
    ///     Minimum="0"
    ///     Maximum="99"
    ///     Step="1"
    ///     Width="78" Height="28"/>
    /// </summary>
    public partial class NumberInput : UserControl
    {
        public NumberInput()
        {
            InitializeComponent();
        }

        #region Dependency Properties

        /// <summary>
        /// Value Dependency Property - 현재 숫자 값
        /// </summary>
        public static readonly DependencyProperty ValueProperty =
            DependencyProperty.Register(
                nameof(Value),
                typeof(int),
                typeof(NumberInput),
                new FrameworkPropertyMetadata(
                    0,
                    FrameworkPropertyMetadataOptions.BindsTwoWayByDefault,
                    OnValueChanged));

        public int Value
        {
            get => (int)GetValue(ValueProperty);
            set => SetValue(ValueProperty, value);
        }

        /// <summary>
        /// Minimum Dependency Property - 최소값
        /// </summary>
        public static readonly DependencyProperty MinimumProperty =
            DependencyProperty.Register(
                nameof(Minimum),
                typeof(int),
                typeof(NumberInput),
                new PropertyMetadata(0));

        public int Minimum
        {
            get => (int)GetValue(MinimumProperty);
            set => SetValue(MinimumProperty, value);
        }

        /// <summary>
        /// Maximum Dependency Property - 최대값
        /// </summary>
        public static readonly DependencyProperty MaximumProperty =
            DependencyProperty.Register(
                nameof(Maximum),
                typeof(int),
                typeof(NumberInput),
                new PropertyMetadata(int.MaxValue));

        public int Maximum
        {
            get => (int)GetValue(MaximumProperty);
            set => SetValue(MaximumProperty, value);
        }

        /// <summary>
        /// Step Dependency Property - 증감 단위
        /// </summary>
        public static readonly DependencyProperty StepProperty =
            DependencyProperty.Register(
                nameof(Step),
                typeof(int),
                typeof(NumberInput),
                new PropertyMetadata(1));

        public int Step
        {
            get => (int)GetValue(StepProperty);
            set => SetValue(StepProperty, value);
        }

        #endregion

        #region Events

        /// <summary>
        /// ValueChanged Event - Value가 변경될 때 발생
        /// </summary>
        public static readonly RoutedEvent ValueChangedEvent =
            EventManager.RegisterRoutedEvent(
                nameof(ValueChanged),
                RoutingStrategy.Bubble,
                typeof(RoutedPropertyChangedEventHandler<int>),
                typeof(NumberInput));

        public event RoutedPropertyChangedEventHandler<int> ValueChanged
        {
            add { AddHandler(ValueChangedEvent, value); }
            remove { RemoveHandler(ValueChangedEvent, value); }
        }

        #endregion

        #region Event Handlers

        private static void OnValueChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            var control = (NumberInput)d;
            var oldValue = (int)e.OldValue;
            var newValue = (int)e.NewValue;

            // 범위 체크
            if (newValue < control.Minimum)
            {
                control.Value = control.Minimum;
                return;
            }
            if (newValue > control.Maximum)
            {
                control.Value = control.Maximum;
                return;
            }

            // ValueChanged 이벤트 발생
            control.RaiseEvent(new RoutedPropertyChangedEventArgs<int>(oldValue, newValue, ValueChangedEvent));

            // 버튼 활성화 상태 업데이트
            control.UpdateButtonStates();
        }

        private void IncrementButton_Click(object sender, RoutedEventArgs e)
        {
            if (!IsEnabled) return;

            var newValue = Value + Step;
            if (newValue <= Maximum)
            {
                Value = newValue;
            }
        }

        private void DecrementButton_Click(object sender, RoutedEventArgs e)
        {
            if (!IsEnabled) return;

            var newValue = Value - Step;
            if (newValue >= Minimum)
            {
                Value = newValue;
            }
        }

        #endregion

        #region Helper Methods

        /// <summary>
        /// 버튼 활성화 상태 업데이트
        /// </summary>
        private void UpdateButtonStates()
        {
            if (IncrementButton != null)
            {
                IncrementButton.IsEnabled = IsEnabled && Value < Maximum;
            }

            if (DecrementButton != null)
            {
                DecrementButton.IsEnabled = IsEnabled && Value > Minimum;
            }

            // Disabled 상태일 때 배경색 변경
            if (MainBorder != null)
            {
                MainBorder.Background = IsEnabled
                    ? (System.Windows.Media.Brush)FindResource("White")
                    : (System.Windows.Media.Brush)FindResource("Gray100");
            }

            if (ValueDisplay != null)
            {
                ValueDisplay.Foreground = IsEnabled
                    ? (System.Windows.Media.Brush)FindResource("Gray800")
                    : (System.Windows.Media.Brush)FindResource("Gray500");
            }
        }

        protected override void OnPropertyChanged(DependencyPropertyChangedEventArgs e)
        {
            base.OnPropertyChanged(e);

            if (e.Property == IsEnabledProperty)
            {
                UpdateButtonStates();
            }
        }

        #endregion
    }
}

