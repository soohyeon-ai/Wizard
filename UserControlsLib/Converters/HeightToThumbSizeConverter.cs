using System;
using System.Globalization;
using System.Windows.Data;

namespace UserControlsLib.Converters
{
    /// <summary>
    /// 컨트롤의 높이를 기반으로 Thumb의 크기를 계산하는 컨버터
    /// </summary>
    public class HeightToThumbSizeConverter : IValueConverter
    {
        public object Convert(object value, Type targetType, object parameter, CultureInfo culture)
        {
            if (value is double height && height > 0)
            {
                // 상하 마진 4씩을 제외한 크기 (이미지 명세에 따라)
                return height - 8;
            }
            return 16; // 기본값
        }

        public object ConvertBack(object value, Type targetType, object parameter, CultureInfo culture)
        {
            throw new NotImplementedException();
        }
    }
} 