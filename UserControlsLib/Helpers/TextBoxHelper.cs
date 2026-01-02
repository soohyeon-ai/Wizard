using System.Windows;
using System.Windows.Controls;

namespace UserControlsLib.Helpers
{
    public static class TextBoxHelper
    {
        #region IsInvalid Property

        public static readonly DependencyProperty IsInvalidProperty =
            DependencyProperty.RegisterAttached(
                "IsInvalid",
                typeof(bool),
                typeof(TextBoxHelper),
                new PropertyMetadata(false));

        public static void SetIsInvalid(TextBox element, bool value)
            => element.SetValue(IsInvalidProperty, value);

        public static bool GetIsInvalid(TextBox element)
            => (bool)element.GetValue(IsInvalidProperty);

        #endregion

        #region Placeholder Property

        public static readonly DependencyProperty PlaceholderProperty =
            DependencyProperty.RegisterAttached(
                "Placeholder",
                typeof(string),
                typeof(TextBoxHelper),
                new PropertyMetadata(null));

        public static void SetPlaceholder(TextBox element, string value)
            => element.SetValue(PlaceholderProperty, value);

        public static string GetPlaceholder(TextBox element)
            => (string)element.GetValue(PlaceholderProperty);

        #endregion

        #region ErrorMessage Property

        public static readonly DependencyProperty ErrorMessageProperty =
            DependencyProperty.RegisterAttached(
                "ErrorMessage",
                typeof(string),
                typeof(TextBoxHelper),
                new PropertyMetadata(null));

        public static void SetErrorMessage(TextBox element, string value)
            => element.SetValue(ErrorMessageProperty, value);

        public static string GetErrorMessage(TextBox element)
            => (string)element.GetValue(ErrorMessageProperty);

        #endregion
    }
} 