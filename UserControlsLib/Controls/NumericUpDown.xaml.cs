using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;
using System.Text.RegularExpressions;

namespace UserControlsLib.Controls
{
    /// <summary>
    /// NumericUpDown.xaml에 대한 상호 작용 논리
    /// </summary>
    public partial class NumericUpDown : UserControl
    {
        public static readonly DependencyProperty ValueProperty =
            DependencyProperty.Register(
                nameof(Value), typeof(int), typeof(NumericUpDown),
                new FrameworkPropertyMetadata(0, FrameworkPropertyMetadataOptions.BindsTwoWayByDefault, OnValueChanged));

        public static readonly DependencyProperty StepProperty =
            DependencyProperty.Register(
                nameof(Step), typeof(int), typeof(NumericUpDown),
                new PropertyMetadata(1));

        public int Value
        {
            get => (int)GetValue(ValueProperty);
            set => SetValue(ValueProperty, value);
        }

        public int Step
        {
            get => (int)GetValue(StepProperty);
            set => SetValue(StepProperty, value);
        }

        public NumericUpDown()
        {
            InitializeComponent();
            PART_TextBox.PreviewTextInput += PART_TextBox_PreviewTextInput;
            PART_TextBox.PreviewKeyDown += PART_TextBox_PreviewKeyDown;
            PART_TextBox.TextChanged += PART_TextBox_TextChanged;
            PART_TextBox.PreviewMouseWheel += PART_TextBox_PreviewMouseWheel;
            PART_TextBox.GotFocus += PART_TextBox_GotFocus;
            PART_TextBox.LostFocus += PART_TextBox_LostFocus;
            PART_UpButton.Click += PART_UpButton_Click;
            PART_DownButton.Click += PART_DownButton_Click;
            DataObject.AddPastingHandler(PART_TextBox, OnPaste);
            PART_TextBox.Text = Value.ToString();
        }

        private static void OnValueChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            var control = (NumericUpDown)d;
            if (control.PART_TextBox.Text != control.Value.ToString())
                control.PART_TextBox.Text = control.Value.ToString();
        }

        private void PART_UpButton_Click(object sender, RoutedEventArgs e)
        {
            Value += Step;
        }

        private void PART_DownButton_Click(object sender, RoutedEventArgs e)
        {
            Value -= Step;
        }

        private void PART_TextBox_PreviewTextInput(object sender, TextCompositionEventArgs e)
        {
            e.Handled = !IsTextAllowed(e.Text);
        }

        private void PART_TextBox_PreviewKeyDown(object sender, KeyEventArgs e)
        {
            // 음수 입력 허용: '-' 첫 글자만 허용
            if (e.Key == Key.OemMinus || e.Key == Key.Subtract)
            {
                if (PART_TextBox.SelectionStart != 0 || PART_TextBox.Text.Contains("-"))
                    e.Handled = true;
            }
        }

        private void PART_TextBox_TextChanged(object sender, TextChangedEventArgs e)
        {
            if (int.TryParse(PART_TextBox.Text, out int v))
            {
                if (Value != v)
                    Value = v;
            }
            else if (PART_TextBox.Text == "-")
            {
                // 음수 입력 중간 허용
            }
            else
            {
                PART_TextBox.Text = Value.ToString();
                PART_TextBox.CaretIndex = PART_TextBox.Text.Length;
            }
        }

        private void PART_TextBox_PreviewMouseWheel(object sender, MouseWheelEventArgs e)
        {
            if (e.Delta > 0)
                Value += Step;
            else
                Value -= Step;
            e.Handled = true;
        }

        private void OnPaste(object sender, DataObjectPastingEventArgs e)
        {
            if (e.DataObject.GetDataPresent(typeof(string)))
            {
                string text = (string)e.DataObject.GetData(typeof(string));
                if (!IsTextAllowed(text))
                    e.CancelCommand();
            }
            else
            {
                e.CancelCommand();
            }
        }

        private static bool IsTextAllowed(string text)
        {
            return Regex.IsMatch(text, "^-?\\d*$");
        }

        private void PART_TextBox_GotFocus(object sender, RoutedEventArgs e)
        {
            PART_Border.Background = Brushes.White;
        }

        private void PART_TextBox_LostFocus(object sender, RoutedEventArgs e)
        {
            PART_Border.Background = (SolidColorBrush)FindResource("Gray100");
        }
    }
}
