using System;
using System.Globalization;
using System.Windows;
using System.Windows.Data;

namespace UserControlsLib.Converters
{
    public class TextAndFocusToVisibilityConverter : IMultiValueConverter
    {
        public object Convert(object[] values, Type targetType, object parameter, CultureInfo culture)
        {
            var text = values[0] as string;
            var isFocused = values[1] as bool? ?? false;

            return string.IsNullOrEmpty(text) && !isFocused
                ? Visibility.Visible
                : Visibility.Collapsed;
        }

        public object[] ConvertBack(object value, Type[] targetTypes, object parameter, CultureInfo culture)
        {
            throw new NotSupportedException();
        }
    }
}
