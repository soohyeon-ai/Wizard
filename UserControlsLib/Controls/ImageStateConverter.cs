using System;
using System.Globalization;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Media.Imaging;

namespace UserControlsLib.Controls
{
    public class ImageStateConverter : IMultiValueConverter
    {
        public object Convert(object[] values, Type targetType, object parameter, CultureInfo culture)
        {
            if (values.Length < 4) return null;

            var isChecked = values[0] as bool?;
            var onImageSource = values[1] as string;
            var offImageSource = values[2] as string;
            var icon = values[3];

            try
            {
                string sourceToUse = null;
                if (isChecked == true && !string.IsNullOrEmpty(onImageSource))
                {
                    sourceToUse = onImageSource;
                }
                else if (isChecked == false && !string.IsNullOrEmpty(offImageSource))
                {
                    sourceToUse = offImageSource;
                }

                if (!string.IsNullOrEmpty(sourceToUse))
                {
                    var image = new Image
                    {
                        Width = 16,
                        Height = 16
                    };

                    var bitmapImage = new BitmapImage();
                    bitmapImage.BeginInit();
                    bitmapImage.UriSource = new Uri(sourceToUse, UriKind.RelativeOrAbsolute);
                    bitmapImage.EndInit();
                    image.Source = bitmapImage;

                    return image;
                }

                return icon;
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine($"ImageStateConverter 오류: {ex.Message}");
                return icon;
            }
        }

        public object[] ConvertBack(object value, Type[] targetTypes, object parameter, CultureInfo culture)
        {
            throw new NotImplementedException();
        }
    }
}
