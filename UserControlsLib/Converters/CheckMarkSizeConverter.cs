using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Data;

namespace UserControlsLib.Converters
{
    public class CheckMarkSizeConverter : IValueConverter
    {
        // value: Grid의 ActualWidth 또는 ActualHeight
        // parameter: 비율(예: 0.7)
        public object Convert(object value, Type targetType, object parameter, CultureInfo culture)
        {
            double size = 0;
            double ratio = 0.7; // 체크마크가 차지할 비율 (70%)

            if (value is double d)
                size = d;

            if (parameter != null && double.TryParse(parameter.ToString(), out double paramRatio))
                ratio = paramRatio;

            return size * ratio;
        }

        public object ConvertBack(object value, Type targetType, object parameter, CultureInfo culture)
        {
            throw new NotImplementedException();
        }
    }
}
