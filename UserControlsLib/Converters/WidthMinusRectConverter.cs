using System;
using System.Globalization;
using System.Windows.Data;

namespace UserControlsLib.Converters
{
    public class WidthMinusRectConverter : IValueConverter
    {
        private const double RECT_WIDTH = 80; // 사각형의 고정 너비

        public object Convert(object value, Type targetType, object parameter, CultureInfo culture)
        {
            if (value is double gridWidth)
            {
                return Math.Max(0, gridWidth - RECT_WIDTH);
            }
            return 0;
        }

        public object ConvertBack(object value, Type targetType, object parameter, CultureInfo culture)
        {
            throw new NotImplementedException();
        }
    }
}
