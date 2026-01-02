using System;
using System.Windows;
using System.Windows.Media;

namespace UserControlsLib.Helpers
{
    public static class ComboBoxHelper
    {
        // ArrowIconSource: 기본 화살표 아이콘 경로
        public static readonly DependencyProperty ArrowIconSourceProperty =
            DependencyProperty.RegisterAttached("ArrowIconSource", typeof(ImageSource), typeof(ComboBoxHelper), new PropertyMetadata(null));

        public static ImageSource GetArrowIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(ArrowIconSourceProperty);
        public static void SetArrowIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(ArrowIconSourceProperty, value);

        // PressedArrowIconSource: 클릭 상태 화살표 아이콘 경로
        public static readonly DependencyProperty PressedArrowIconSourceProperty =
            DependencyProperty.RegisterAttached("PressedArrowIconSource", typeof(ImageSource), typeof(ComboBoxHelper), new PropertyMetadata(null));

        public static ImageSource GetPressedArrowIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(PressedArrowIconSourceProperty);
        public static void SetPressedArrowIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(PressedArrowIconSourceProperty, value);

        // DisabledArrowIconSource: 비활성화 상태 화살표 아이콘 경로
        public static readonly DependencyProperty DisabledArrowIconSourceProperty =
            DependencyProperty.RegisterAttached("DisabledArrowIconSource", typeof(ImageSource), typeof(ComboBoxHelper), new PropertyMetadata(null));

        public static ImageSource GetDisabledArrowIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(DisabledArrowIconSourceProperty);
        public static void SetDisabledArrowIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(DisabledArrowIconSourceProperty, value);

        // InvalidArrowIconSource: 유효하지 않은 상태 화살표 아이콘 경로
        public static readonly DependencyProperty InvalidArrowIconSourceProperty =
            DependencyProperty.RegisterAttached("InvalidArrowIconSource", typeof(ImageSource), typeof(ComboBoxHelper), new PropertyMetadata(null));

        public static ImageSource GetInvalidArrowIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(InvalidArrowIconSourceProperty);
        public static void SetInvalidArrowIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(InvalidArrowIconSourceProperty, value);
        
        // IsInvalid: 콤보박스가 유효하지 않은 상태인지 여부
        public static readonly DependencyProperty IsInvalidProperty =
            DependencyProperty.RegisterAttached(
                "IsInvalid",
                typeof(bool),
                typeof(ComboBoxHelper),
                new PropertyMetadata(false));

        public static bool GetIsInvalid(DependencyObject obj)
        {
            return (bool)obj.GetValue(IsInvalidProperty);
        }

        public static void SetIsInvalid(DependencyObject obj, bool value)
        {
            obj.SetValue(IsInvalidProperty, value);
        }
    }
} 