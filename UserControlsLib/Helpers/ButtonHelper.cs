using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Media;
using System.Windows;
using System.Windows.Controls;

namespace UserControlsLib.Helpers
{
    public enum IconPosition
    {
        IconOnly,
        Left,
        Right,
        TextOnly // 텍스트만 표시할 경우 명시적으로 지정
    }

    public enum ButtonIconPosition
    {
        TextOnly,
        IconOnly,
        Left,
        Right
    }

    public enum ButtonDirection
    {
        Left,
        Right
    }

    public static class ButtonHelper
    {
        // IconSource: 기본/활성화 상태 아이콘 경로
        public static readonly DependencyProperty IconSourceProperty =
            DependencyProperty.RegisterAttached("IconSource", typeof(ImageSource), typeof(ButtonHelper), new PropertyMetadata(null));

        public static ImageSource GetIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(IconSourceProperty);
        public static void SetIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(IconSourceProperty, value);

        // HoverIconSource: 마우스 오버 상태 아이콘 경로
        public static readonly DependencyProperty HoverIconSourceProperty =
            DependencyProperty.RegisterAttached("HoverIconSource", typeof(ImageSource), typeof(ButtonHelper), new PropertyMetadata(null));

        public static ImageSource GetHoverIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(HoverIconSourceProperty);
        public static void SetHoverIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(HoverIconSourceProperty, value);

        // PressedIconSource: 클릭 상태 아이콘 경로
        public static readonly DependencyProperty PressedIconSourceProperty =
            DependencyProperty.RegisterAttached("PressedIconSource", typeof(ImageSource), typeof(ButtonHelper), new PropertyMetadata(null));

        public static ImageSource GetPressedIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(PressedIconSourceProperty);
        public static void SetPressedIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(PressedIconSourceProperty, value);

        // DisabledIconSource: 비활성화 상태 아이콘 경로
        public static readonly DependencyProperty DisabledIconSourceProperty =
            DependencyProperty.RegisterAttached("DisabledIconSource", typeof(ImageSource), typeof(ButtonHelper), new PropertyMetadata(null));

        public static ImageSource GetDisabledIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(DisabledIconSourceProperty);
        public static void SetDisabledIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(DisabledIconSourceProperty, value);

        // InvalidIconSource: 유효하지 않은 상태 아이콘 경로
        public static readonly DependencyProperty InvalidIconSourceProperty =
            DependencyProperty.RegisterAttached("InvalidIconSource", typeof(ImageSource), typeof(ButtonHelper), new PropertyMetadata(null));

        public static ImageSource GetInvalidIconSource(DependencyObject obj) => (ImageSource)obj.GetValue(InvalidIconSourceProperty);
        public static void SetInvalidIconSource(DependencyObject obj, ImageSource value) => obj.SetValue(InvalidIconSourceProperty, value);

        // IconPosition: 아이콘 위치 (IconOnly, Left, Right, TextOnly)
        public static readonly DependencyProperty IconPositionProperty =
            DependencyProperty.RegisterAttached("IconPosition", typeof(IconPosition), typeof(ButtonHelper), new PropertyMetadata(IconPosition.IconOnly)); // 기본값 IconOnly

        public static IconPosition GetIconPosition(DependencyObject obj) => (IconPosition)obj.GetValue(IconPositionProperty);
        public static void SetIconPosition(DependencyObject obj, IconPosition value) => obj.SetValue(IconPositionProperty, value);

        // IconSize: 아이콘 크기 (Width와 Height 동일하게 사용)
        public static readonly DependencyProperty IconSizeProperty =
            DependencyProperty.RegisterAttached("IconSize", typeof(double), typeof(ButtonHelper), new PropertyMetadata(16.0)); // 기본값 16

        public static double GetIconSize(DependencyObject obj) => (double)obj.GetValue(IconSizeProperty);
        public static void SetIconSize(DependencyObject obj, double value) => obj.SetValue(IconSizeProperty, value);

        // IconWidth: 아이콘 크기 (Width)
        public static readonly DependencyProperty IconWidthProperty =
            DependencyProperty.RegisterAttached("IconWidth", typeof(double), typeof(ButtonHelper), new PropertyMetadata(10.0));

        public static void SetIconWidth(UIElement element, double value) => element.SetValue(IconWidthProperty, value);
        public static double GetIconWidth(UIElement element) => (double)element.GetValue(IconWidthProperty);

        // IconHeight: 아이콘 크기 (Height)
        public static readonly DependencyProperty IconHeightProperty =
            DependencyProperty.RegisterAttached("IconHeight", typeof(double), typeof(ButtonHelper), new PropertyMetadata(10.0));

        public static void SetIconHeight(UIElement element, double value) => element.SetValue(IconHeightProperty, value);
        public static double GetIconHeight(UIElement element) => (double)element.GetValue(IconHeightProperty);

        // CornerRadius: 버튼의 모서리 둥글기
        public static readonly DependencyProperty CornerRadiusProperty =
            DependencyProperty.RegisterAttached(
                "CornerRadius",
                typeof(CornerRadius),
                typeof(ButtonHelper),
                new PropertyMetadata(new CornerRadius(2))); // 기본값 2

        public static CornerRadius GetCornerRadius(DependencyObject obj)
        {
            return (CornerRadius)obj.GetValue(CornerRadiusProperty);
        }

        public static void SetCornerRadius(DependencyObject obj, CornerRadius value)
        {
            obj.SetValue(CornerRadiusProperty, value);
        }

        // Direction: 버튼의 방향 (Left, Right)
        public static readonly DependencyProperty DirectionProperty =
            DependencyProperty.RegisterAttached(
                "Direction",
                typeof(ButtonDirection),
                typeof(ButtonHelper),
                new PropertyMetadata(ButtonDirection.Left)); // 기본값 Left

        public static ButtonDirection GetDirection(DependencyObject obj)
        {
            return (ButtonDirection)obj.GetValue(DirectionProperty);
        }

        public static void SetDirection(DependencyObject obj, ButtonDirection value)
        {
            obj.SetValue(DirectionProperty, value);
        }

        // IsInvalid: 버튼이 유효하지 않은 상태인지 여부
        public static readonly DependencyProperty IsInvalidProperty =
            DependencyProperty.RegisterAttached(
                "IsInvalid",
                typeof(bool),
                typeof(ButtonHelper),
                new PropertyMetadata(false));

        public static bool GetIsInvalid(DependencyObject obj)
        {
            return (bool)obj.GetValue(IsInvalidProperty);
        }

        public static void SetIsInvalid(DependencyObject obj, bool value)
        {
            obj.SetValue(IsInvalidProperty, value);
        }

        // StretchIcon: 아이콘이 버튼 영역을 채우도록 늘릴지 여부
        public static readonly DependencyProperty StretchIconProperty =
            DependencyProperty.RegisterAttached(
                "StretchIcon", 
                typeof(bool), 
                typeof(ButtonHelper), 
                new PropertyMetadata(false));

        public static bool GetStretchIcon(DependencyObject obj) => (bool)obj.GetValue(StretchIconProperty);
        public static void SetStretchIcon(DependencyObject obj, bool value) => obj.SetValue(StretchIconProperty, value);

        // OnText: ToggleButton의 ON 상태 텍스트
        public static readonly DependencyProperty OnTextProperty =
            DependencyProperty.RegisterAttached(
                "OnText",
                typeof(string),
                typeof(ButtonHelper),
                new PropertyMetadata("ON"));

        public static string GetOnText(DependencyObject obj) => (string)obj.GetValue(OnTextProperty);
        public static void SetOnText(DependencyObject obj, string value) => obj.SetValue(OnTextProperty, value);

        // OffText: ToggleButton의 OFF 상태 텍스트
        public static readonly DependencyProperty OffTextProperty =
            DependencyProperty.RegisterAttached(
                "OffText",
                typeof(string),
                typeof(ButtonHelper),
                new PropertyMetadata("OFF"));

        public static string GetOffText(DependencyObject obj) => (string)obj.GetValue(OffTextProperty);
        public static void SetOffText(DependencyObject obj, string value) => obj.SetValue(OffTextProperty, value);
    }
}
