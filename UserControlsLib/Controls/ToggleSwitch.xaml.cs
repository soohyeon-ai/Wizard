using System.Windows;
using System.Windows.Controls.Primitives;

namespace UserControlsLib.Controls
{
    /// <summary>
    /// 토글 스위치 컨트롤
    /// </summary>
    public partial class ToggleSwitch : ToggleButton
    {
        #region Dependency Properties

        /// <summary>
        /// 켜짐 상태일 때 표시되는 텍스트
        /// </summary>
        public static readonly DependencyProperty OnTextProperty =
            DependencyProperty.Register(
                nameof(OnText),
                typeof(string),
                typeof(ToggleSwitch),
                new PropertyMetadata("ON"));

        /// <summary>
        /// 꺼짐 상태일 때 표시되는 텍스트
        /// </summary>
        public static readonly DependencyProperty OffTextProperty =
            DependencyProperty.Register(
                nameof(OffText),
                typeof(string),
                typeof(ToggleSwitch),
                new PropertyMetadata("OFF"));

        /// <summary>
        /// 토글 스위치의 높이
        /// </summary>
        public static readonly DependencyProperty ToggleHeightProperty =
            DependencyProperty.Register(
                nameof(ToggleHeight),
                typeof(double),
                typeof(ToggleSwitch),
                new PropertyMetadata(24.0));

        #endregion

        #region Properties

        /// <summary>
        /// 켜짐 상태일 때 표시되는 텍스트를 가져오거나 설정합니다.
        /// </summary>
        public string OnText
        {
            get => (string)GetValue(OnTextProperty);
            set => SetValue(OnTextProperty, value);
        }

        /// <summary>
        /// 꺼짐 상태일 때 표시되는 텍스트를 가져오거나 설정합니다.
        /// </summary>
        public string OffText
        {
            get => (string)GetValue(OffTextProperty);
            set => SetValue(OffTextProperty, value);
        }

        /// <summary>
        /// 토글 스위치의 높이를 가져오거나 설정합니다.
        /// </summary>
        public double ToggleHeight
        {
            get => (double)GetValue(ToggleHeightProperty);
            set => SetValue(ToggleHeightProperty, value);
        }

        #endregion

        /// <summary>
        /// ToggleSwitch의 새 인스턴스를 초기화합니다.
        /// </summary>
        public ToggleSwitch()
        {
            InitializeComponent();
            this.Cursor = System.Windows.Input.Cursors.Hand;
        }
    }
} 