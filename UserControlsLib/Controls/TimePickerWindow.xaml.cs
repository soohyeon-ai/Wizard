using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Linq;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Input;
using System.Windows.Media;

namespace UserControlsLib.Controls
{
    public partial class TimePickerWindow : Window
    {
        private int _selectedHour = 0;
        private int _hoverHour = 0;
        private int _selectedMinute = 0;
        private int _hoverMinute = 0;
        private const int VISIBLE_COUNT = 7;
        private const int CENTER_INDEX = 3; // 0-based, 4번째

        // 선택된 시간을 반환하는 속성
        public string SelectedTime => $"{_selectedHour:D2}:{_selectedMinute:D2}";

        public TimePickerWindow(int? initialHour = null, int? initialMinute = null)
        {
            InitializeComponent();
            Loaded += TimePickerWindow_Loaded;
            HourListBox.PreviewMouseWheel += HourListBox_PreviewMouseWheel;
            MinuteListBox.PreviewMouseWheel += MinuteListBox_PreviewMouseWheel;

            // 초기값 설정
            if (initialHour.HasValue)
            {
                _selectedHour = initialHour.Value;
                _hoverHour = initialHour.Value;
                HourDisplayBox.Text = _selectedHour.ToString("D2");
            }
            if (initialMinute.HasValue)
            {
                _selectedMinute = initialMinute.Value;
                _hoverMinute = initialMinute.Value;
                MinuteDisplayBox.Text = _selectedMinute.ToString("D2");
            }
        }

        private void TimePickerWindow_Loaded(object sender, RoutedEventArgs e)
        {
            // 초기값이 설정되지 않은 경우에만 0으로 초기화
            if (!HourDisplayBox.Text.Any())
            {
                _selectedHour = 0;
                _hoverHour = 0;
                HourDisplayBox.Text = "00";
            }
            if (!MinuteDisplayBox.Text.Any())
            {
                _selectedMinute = 0;
                _hoverMinute = 0;
                MinuteDisplayBox.Text = "00";
            }
            UpdateHourListBox();
            UpdateMinuteListBox();
        }

        private void UpdateHourListBox()
        {
            HourListBox.Items.Clear();
            for (int i = -CENTER_INDEX; i <= VISIBLE_COUNT - CENTER_INDEX - 1; i++)
            {
                int hour = (_hoverHour + i + 24) % 24;
                var item = new ListBoxItem { Content = hour.ToString(), Tag = hour };
                if (hour == _hoverHour && i == 0)
                {
                    // 중앙 항목에만 하이라이트 스타일 적용
                    item.Background = new System.Windows.Media.SolidColorBrush(System.Windows.Media.Color.FromRgb(0xEE, 0xEE, 0xEE));
                    item.FontWeight = FontWeights.Bold;
                }
                HourListBox.Items.Add(item);
            }
        }

        private void UpdateMinuteListBox()
        {
            MinuteListBox.Items.Clear();
            for (int i = -CENTER_INDEX; i <= VISIBLE_COUNT - CENTER_INDEX - 1; i++)
            {
                int Minute = (_hoverMinute + i + 60) % 60;
                var item = new ListBoxItem { Content = Minute.ToString(), Tag = Minute };
                if (Minute == _hoverMinute && i == 0)
                {
                    // 중앙 항목에만 하이라이트 스타일 적용
                    item.Background = new System.Windows.Media.SolidColorBrush(System.Windows.Media.Color.FromRgb(0xEE, 0xEE, 0xEE));
                    item.FontWeight = FontWeights.Bold;
                }
                MinuteListBox.Items.Add(item);
            }
        }

        private void HourDisplayBox_PreviewMouseDown(object sender, MouseButtonEventArgs e)
        {
            e.Handled = true;
            int hour = 0;
            int.TryParse(HourDisplayBox.Text, out hour);
            _selectedHour = hour;
            _hoverHour = hour;
            UpdateHourListBox();
            HourPopup.IsOpen = true;
            HourListBox.Focus();
        }

        private void MinuteDisplayBox_PreviewMouseDown(object sender, MouseButtonEventArgs e)
        {
            e.Handled = true;
            int minute = 0;
            int.TryParse(MinuteDisplayBox.Text, out minute);
            _selectedMinute = minute;
            _hoverMinute = minute;
            UpdateMinuteListBox();
            MinutePopup.IsOpen = true;
            MinuteListBox.Focus();
        }

        private void HourListBox_SelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            // 아무 동작 안함 (선택은 클릭에서만)
        }

        private void MinuteListBox_SelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            // 아무 동작 안함 (선택은 클릭에서만)
        }

        private void BtnHourUp_Click(object sender, RoutedEventArgs e)
        {
            _hoverHour = (_hoverHour - 1 + 24) % 24;
            UpdateHourListBox();
        }

        private void BtnHourDown_Click(object sender, RoutedEventArgs e)
        {
            _hoverHour = (_hoverHour + 1) % 24;
            UpdateHourListBox();
        }

        private void BtnMinuteUp_Click(object sender, RoutedEventArgs e)
        {
            _hoverMinute = (_hoverMinute - 1 + 60) % 60;
            UpdateMinuteListBox();
        }

        private void BtnMinuteDown_Click(object sender, RoutedEventArgs e)
        {
            _hoverMinute = (_hoverMinute + 1) % 60;
            UpdateMinuteListBox();
        }

        private void HourListBox_PreviewMouseWheel(object sender, MouseWheelEventArgs e)
        {
            if (e.Delta > 0)
            {
                BtnHourUp_Click(sender, null);
            }
            else if (e.Delta < 0)
            {
                BtnHourDown_Click(sender, null);
            }
            e.Handled = true;
        }

        private void MinuteListBox_PreviewMouseWheel(object sender, MouseWheelEventArgs e)
        {
            if (e.Delta > 0)
            {
                BtnMinuteUp_Click(sender, null);
            }
            else if (e.Delta < 0)
            {
                BtnMinuteDown_Click(sender, null);
            }
            e.Handled = true;
        }

        private void HourListBox_PreviewMouseLeftButtonDown(object sender, MouseButtonEventArgs e)
        {
            // 클릭한 위치의 ListBoxItem을 찾음
            var point = e.GetPosition(HourListBox);
            var element = HourListBox.InputHitTest(point) as DependencyObject;
            while (element != null && !(element is ListBoxItem))
                element = VisualTreeHelper.GetParent(element);
            var item = element as ListBoxItem;
            if (item != null)
            {
                int hour = 0;
                if (item.Tag != null && int.TryParse(item.Tag.ToString(), out hour))
                {
                    _selectedHour = hour;
                    _hoverHour = hour;
                    HourDisplayBox.Text = _selectedHour.ToString();
                    HourPopup.IsOpen = false;
                }
            }
        }

        private void MinuteListBox_PreviewMouseLeftButtonDown(object sender, MouseButtonEventArgs e)
        {
            // 클릭한 위치의 ListBoxItem을 찾음
            var point = e.GetPosition(MinuteListBox);
            var element = MinuteListBox.InputHitTest(point) as DependencyObject;
            while (element != null && !(element is ListBoxItem))
                element = VisualTreeHelper.GetParent(element);
            var item = element as ListBoxItem;
            if (item != null)
            {
                int minute = 0;
                if (item.Tag != null && int.TryParse(item.Tag.ToString(), out minute))
                {
                    _selectedMinute = minute;
                    _hoverMinute = minute;
                    MinuteDisplayBox.Text = _selectedMinute.ToString();
                    MinutePopup.IsOpen = false;
                }
            }
        }

        private void ApplyButton_Click(object sender, RoutedEventArgs e)
        {
            this.DialogResult = true;
            this.Close();
        }

        private void HourDisplayBox_PreviewMouseWheel(object sender, MouseWheelEventArgs e)
        {
            e.Handled = true;
            if (!HourPopup.IsOpen)
            {
                int hour = 0;
                int.TryParse(HourDisplayBox.Text, out hour);
                _selectedHour = hour;
                _hoverHour = hour;
                UpdateHourListBox();
                HourPopup.IsOpen = true;
                HourListBox.Focus();
            }

            if (e.Delta > 0)
            {
                BtnHourUp_Click(sender, null);
            }
            else if (e.Delta < 0)
            {
                BtnHourDown_Click(sender, null);
            }
        }

        private void MinuteDisplayBox_PreviewMouseWheel(object sender, MouseWheelEventArgs e)
        {
            e.Handled = true;
            if (!MinutePopup.IsOpen)
            {
                int minute = 0;
                int.TryParse(MinuteDisplayBox.Text, out minute);
                _selectedMinute = minute;
                _hoverMinute = minute;
                UpdateMinuteListBox();
                MinutePopup.IsOpen = true;
                MinuteListBox.Focus();
            }

            if (e.Delta > 0)
            {
                BtnMinuteUp_Click(sender, null);
            }
            else if (e.Delta < 0)
            {
                BtnMinuteDown_Click(sender, null);
            }
        }
    }
}