using System;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Media;
using System.Windows.Shapes;

namespace UserControlsLib.Controls
{
    public partial class SpeedGaugeControl : UserControl
    {
        public SpeedGaugeControl()
        {
            InitializeComponent();
            UpdateProgressArc();
        }

        #region DependencyProperties

        public double Speed
        {
            get { return (double)GetValue(SpeedProperty); }
            set { SetValue(SpeedProperty, value); }
        }

        public static readonly DependencyProperty SpeedProperty =
            DependencyProperty.Register("Speed", typeof(double), typeof(SpeedGaugeControl),
                new PropertyMetadata(0.0, OnSpeedChanged));

        public double MaxSpeed
        {
            get { return (double)GetValue(MaxSpeedProperty); }
            set { SetValue(MaxSpeedProperty, value); }
        }

        public static readonly DependencyProperty MaxSpeedProperty =
            DependencyProperty.Register("MaxSpeed", typeof(double), typeof(SpeedGaugeControl),
                new PropertyMetadata(100.0, OnSpeedChanged));

        public string MainText
        {
            get { return (string)GetValue(MainTextProperty); }
            set { SetValue(MainTextProperty, value); }
        }

        public static readonly DependencyProperty MainTextProperty =
            DependencyProperty.Register("MainText", typeof(string), typeof(SpeedGaugeControl),
                new PropertyMetadata("X 1.0"));

        public string SpeedValue
        {
            get { return (string)GetValue(SpeedValueProperty); }
            set { SetValue(SpeedValueProperty, value); }
        }

        public static readonly DependencyProperty SpeedValueProperty =
            DependencyProperty.Register("SpeedValue", typeof(string), typeof(SpeedGaugeControl),
                new PropertyMetadata("0"));

        public string SpeedUnit
        {
            get { return (string)GetValue(SpeedUnitProperty); }
            set { SetValue(SpeedUnitProperty, value); }
        }

        public static readonly DependencyProperty SpeedUnitProperty =
            DependencyProperty.Register("SpeedUnit", typeof(string), typeof(SpeedGaugeControl),
                new PropertyMetadata("μm/s"));

        public string SubText
        {
            get { return (string)GetValue(SubTextProperty); }
            set { SetValue(SubTextProperty, value); }
        }

        public static readonly DependencyProperty SubTextProperty =
            DependencyProperty.Register("SubText", typeof(string), typeof(SpeedGaugeControl),
                new PropertyMetadata("0 μm/s"));

        #endregion

        private static void OnSpeedChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            var control = (SpeedGaugeControl)d;
            control.UpdateProgressArc();
        }

        private void UpdateProgressArc()
        {
            if (progressArc == null) return;

            double progress = Math.Min(Math.Max(Speed / MaxSpeed, 0), 1);
            double angle = progress * 360; // 전체 각도

            // 6시 방향(270도)에서 시작하여 시계 방향으로 회전
            double startAngle = 270; // 시작 각도 (6시 방향)
            double endAngle = startAngle - angle; // 반시계 방향으로 계산
            if (endAngle < 0) endAngle += 360;

            // 원형 게이지의 끝점 계산
            double radians = endAngle * (Math.PI / 180);
            double radius = 48; // 120x120 크기에 맞게 변경
            double centerX = 60; // 120x120 크기에 맞게 변경
            double centerY = 60; // 120x120 크기에 맞게 변경

            double endX = centerX + (radius * Math.Cos(radians));
            double endY = centerY + (radius * Math.Sin(radians));

            progressArc.Point = new Point(endX, endY);
            progressArc.IsLargeArc = angle > 180;
        }
    }
} 