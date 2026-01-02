using System;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using System.Windows.Media.Animation;
using System.Windows.Shapes;

namespace UserControlsLib.Controls
{
    public partial class MarqueeProgressBarControl : UserControl
    {
        private Rectangle _bounceRect;
        private Grid _rootGrid;
        private Storyboard _bounceAnimation;
        private DoubleAnimation _animation;
        private bool _isDisposed;
        private bool _isInitialized;

        static MarqueeProgressBarControl()
        {
            // 전역 애니메이션 프레임 레이트 설정 (기본값: 60fps)
            Timeline.DesiredFrameRateProperty.OverrideMetadata(
                typeof(Timeline),
                new PropertyMetadata(30));
        }

        public static readonly DependencyProperty IsIndeterminateProperty =
            DependencyProperty.Register(
                nameof(IsIndeterminate),
                typeof(bool),
                typeof(MarqueeProgressBarControl),
                new PropertyMetadata(false, OnIsIndeterminateChanged));

        public static readonly DependencyProperty AnimationDurationProperty =
            DependencyProperty.Register(
                nameof(AnimationDuration),
                typeof(double),
                typeof(MarqueeProgressBarControl),
                new PropertyMetadata(1.0, OnAnimationDurationChanged));

        public bool IsIndeterminate
        {
            get => (bool)GetValue(IsIndeterminateProperty);
            set => SetValue(IsIndeterminateProperty, value);
        }

        public double AnimationDuration
        {
            get => (double)GetValue(AnimationDurationProperty);
            set => SetValue(AnimationDurationProperty, value);
        }

        private static void OnIsIndeterminateChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            if (d is MarqueeProgressBarControl control && !control._isDisposed)
            {
                if ((bool)e.NewValue)
                {
                    control.StartAnimation();
                }
                else
                {
                    control.StopAnimation();
                }
            }
        }

        private static void OnAnimationDurationChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            if (d is MarqueeProgressBarControl control && !control._isDisposed)
            {
                control.UpdateAnimationDuration();
            }
        }

        public MarqueeProgressBarControl()
        {
            InitializeComponent();
            this.Loaded += MarqueeProgressBarControl_Loaded;
            this.Unloaded += MarqueeProgressBarControl_Unloaded;
        }

        private void MarqueeProgressBarControl_Loaded(object sender, RoutedEventArgs e)
        {
            if (!_isInitialized)
            {
                InitializeAnimation();
                _isInitialized = true;
            }
        }

        private void MarqueeProgressBarControl_Unloaded(object sender, RoutedEventArgs e)
        {
            Cleanup();
        }

        private void InitializeAnimation()
        {
            if (_isDisposed) return;

            _rootGrid = FindName("RootGrid") as Grid;
            _bounceRect = FindName("BounceRect") as Rectangle;

            if (_rootGrid == null || _bounceRect == null)
            {
                return;
            }

            CreateAnimation();

            // IsIndeterminate가 true인 경우 애니메이션 시작
            if (IsIndeterminate)
            {
                StartAnimation();
            }
        }

        private void CreateAnimation()
        {
            // 애니메이션 생성 - 성능 최적화 적용
            _animation = new DoubleAnimation
            {
                From = 0,
                To = Math.Max(0, _rootGrid.ActualWidth - _bounceRect.Width),
                Duration = TimeSpan.FromSeconds(AnimationDuration),
                AutoReverse = true,
                RepeatBehavior = RepeatBehavior.Forever,
                AccelerationRatio = 0.3,
                DecelerationRatio = 0.3,
                // 성능 최적화를 위한 설정
                IsAdditive = false,
                IsCumulative = false
            };

            _bounceAnimation = new Storyboard();
            _bounceAnimation.Children.Add(_animation);
            Storyboard.SetTarget(_animation, _bounceRect);
            Storyboard.SetTargetProperty(_animation, new PropertyPath("(Rectangle.RenderTransform).(TranslateTransform.X)"));

            // 모든 설정이 완료된 후 Freeze
            _animation.Freeze();
        }

        private void UpdateAnimationDuration()
        {
            if (_isDisposed || !_isInitialized || _bounceAnimation == null || _bounceRect == null) 
                return;

            // 애니메이션 상태 확인 전에 유효성 검사 추가
            bool wasRunning = false;
            try 
            {
                wasRunning = _bounceAnimation.GetCurrentState(_bounceRect) == ClockState.Active;
            }
            catch (InvalidOperationException)
            {
                // 애니메이션이 시작되지 않은 상태라면 wasRunning은 false로 유지
                wasRunning = false;
            }
            
            if (wasRunning)
            {
                StopAnimation();
            }

            CreateAnimation();

            if (wasRunning && IsIndeterminate)
            {
                StartAnimation();
            }
        }

        private void StartAnimation()
        {
            if (_isDisposed || !_isInitialized || _bounceRect == null || _bounceAnimation == null || !IsIndeterminate)
            {
                return;
            }

            try
            {
                if (_rootGrid != null)
                {
                    // 애니메이션 거리 업데이트가 필요한 경우
                    if (_animation.To != Math.Max(0, _rootGrid.ActualWidth - _bounceRect.Width))
                    {
                        UpdateAnimationDuration();
                    }
                }

                _bounceAnimation.Begin(_bounceRect, true);
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine($"Animation error: {ex.Message}");
            }
        }

        private void StopAnimation()
        {
            if (_isDisposed || !_isInitialized || _bounceAnimation == null || _bounceRect == null)
            {
                return;
            }

            _bounceAnimation.Stop(_bounceRect);
        }

        protected override void OnRenderSizeChanged(SizeChangedInfo sizeInfo)
        {
            base.OnRenderSizeChanged(sizeInfo);
            
            if (_isDisposed || !_isInitialized || _animation == null || _rootGrid == null || _bounceRect == null)
            {
                return;
            }

            // 크기가 변경되었을 때만 애니메이션 업데이트
            if (_animation.To != Math.Max(0, _rootGrid.ActualWidth - _bounceRect.Width))
            {
                UpdateAnimationDuration();
            }
        }

        private void Cleanup()
        {
            if (_isDisposed) return;

            StopAnimation();
            
            if (_bounceAnimation != null)
            {
                _bounceAnimation.Children.Clear();
                _bounceAnimation = null;
            }

            _animation = null;
            _bounceRect = null;
            _rootGrid = null;
            _isDisposed = true;
            _isInitialized = false;
        }
    }
} 