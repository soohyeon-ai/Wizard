using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Controls.Primitives;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Navigation;
using System.Windows.Shapes;

namespace UserControlsLib.Controls
{
    /// <summary>
    /// CalendarWithDayTime.xaml에 대한 상호 작용 논리
    /// </summary>
    public partial class CalendarWithDayTime : UserControl
    {
        private TextBox _activeDateBox = null;
        private ComboBox _activeTimeBox = null; // 현재 활성화된 시간 ComboBox
        private string _originalTimeValue = ""; // 원본 시간 값 (취소 시 복원용)

        // 이벤트 추가
        public event EventHandler<DateTimeFilterChangedEventArgs> DateTimeFilterChanged;

        public CalendarWithDayTime()
        {
            InitializeComponent();
            
            // 이벤트 핸들러 연결
            toggleTime.Checked += ToggleTime_Checked;
            toggleTime.Unchecked += ToggleTime_Unchecked;
            btnToday.Click += BtnToday_Click;
            calendar.SelectedDatesChanged += Calendar_SelectedDatesChanged;
            calendar.MouseDoubleClick += Calendar_MouseDoubleClick;  // 더블클릭 이벤트 추가
            btnApply.Click += BtnApply_Click;
            
            // 초기 상태 숨김
            toastMessage.Visibility = Visibility.Collapsed;

            startDateBox.GotFocus += (s, e) => _activeDateBox = startDateBox;
            endDateBox.GotFocus += (s, e) => _activeDateBox = endDateBox;

            startTimeBox.DropDownOpened += StartTimeBox_DropDownOpened;
            endTimeBox.DropDownOpened += EndTimeBox_DropDownOpened;

            // 팝업 닫힐 때 토글도 함께 꺼지도록
            timeSettingsPopup.Closed += TimeSettingsPopup_Closed;
            timePickerPopup.Closed += TimePickerPopup_Closed;

            // 시간 선택 팝업 이벤트 연결
            HourDisplayBox.GotFocus += HourDisplayBox_GotFocus;
            MinuteDisplayBox.GotFocus += MinuteDisplayBox_GotFocus;
            HourDisplayBox.PreviewMouseWheel += HourDisplayBox_PreviewMouseWheel;
            MinuteDisplayBox.PreviewMouseWheel += MinuteDisplayBox_PreviewMouseWheel;
            BtnHourUp.Click += BtnHourUp_Click;
            BtnHourDown.Click += BtnHourDown_Click;
            BtnMinuteUp.Click += BtnMinuteUp_Click;
            BtnMinuteDown.Click += BtnMinuteDown_Click;
            HourListBox.MouseUp += HourListBox_MouseUp;
            MinuteListBox.MouseUp += MinuteListBox_MouseUp;
            HourListBox.PreviewMouseWheel += HourListBox_PreviewMouseWheel;
            MinuteListBox.PreviewMouseWheel += MinuteListBox_PreviewMouseWheel;
            
            // 적용 버튼 이벤트
            TimePickerApplyButton.Click += TimePickerApplyButton_Click;

            // 성능 최적화: 시간 ComboBox는 필요할 때만 초기화
            toggleTime.Checked += (s, e) => InitializeTimeComboBoxesIfNeeded();
        }

        // 시간 선택 관련 변수
        private int _selectedHour = 0;
        private int _hoverHour = 0;
        private int _selectedMinute = 0;
        private int _hoverMinute = 0;
        private const int VISIBLE_COUNT = 7;
        private const int CENTER_INDEX = 3;

        private bool _timeComboBoxesInitialized = false;

        private void InitializeTimeComboBoxesIfNeeded()
        {
            if (_timeComboBoxesInitialized) return;
            
            InitializeTimeComboBoxes();
            _timeComboBoxesInitialized = true;
        }

        private void InitializeTimeComboBoxes()
        {
            // 시간 목록 생성 (00:00 ~ 23:59)
            var timeList = new List<string>();
            for (int hour = 0; hour < 24; hour++)
            {
                for (int minute = 0; minute < 60; minute++)
                {
                    timeList.Add($"{hour:D2}:{minute:D2}");
                }
            }

            // ComboBox에 시간 목록 추가
            startTimeBox.ItemsSource = timeList;
            endTimeBox.ItemsSource = timeList;

            // 기본값 설정 (시작: 00:00, 종료: 23:59)
            startTimeBox.SelectedItem = "00:00";
            endTimeBox.SelectedItem = "23:59";
        }

        private void ToggleTime_Checked(object sender, RoutedEventArgs e)
        {
            // 팝업 위치 자동 조정
            AdjustPopupPosition();

            // 선택된 날짜가 하나일 경우 시작과 끝 날짜를 모두 설정
            if (calendar.SelectedDates.Count == 1)
            {
                var selectedDate = calendar.SelectedDates[0];
                startDateBox.Text = selectedDate.ToString("yy/MM/dd");
                endDateBox.Text = selectedDate.ToString("yy/MM/dd");
                
                // 시간 기본값 설정
                startTimeBox.SelectedItem = "00:00";
                endTimeBox.SelectedItem = "23:59";
            }
            // 여러 날짜가 선택된 경우는 기존 로직 유지
            else if (calendar.SelectedDates.Count > 1)
            {
                var minDate = calendar.SelectedDates.Min();
                var maxDate = calendar.SelectedDates.Max();
                startDateBox.Text = minDate.ToString("yy/MM/dd");
                endDateBox.Text = maxDate.ToString("yy/MM/dd");
                startTimeBox.SelectedItem = "00:00";
                endTimeBox.SelectedItem = "23:59";
            }

            timeSettingsPopup.IsOpen = true;
        }

        private void AdjustPopupPosition()
        {
            // 기준 요소 (최외곽 보더)
            var targetElement = targetBorder;

            // 기준 요소의 화면상 위치 계산
            var targetPosition = targetElement.PointToScreen(new Point(0, 0));

            // 화면 크기 가져오기
            var screenWidth = SystemParameters.WorkArea.Width;
            var screenHeight = SystemParameters.WorkArea.Height;

            // 팝업 크기 (예상)
            var popupWidth = 286;
            var popupHeight = 200; // 실제 팝업 높이에 맞게 조정

            // 원하는 Offset 값
            var desiredOffset = 5;

            // 1. 아래쪽 배치 시도 (기본 위치)
            var bottomPosition = new Point(
                targetPosition.X,
                targetPosition.Y + targetElement.ActualHeight + desiredOffset
            );

            // 아래쪽이 화면 밖으로 나가는지 확인
            if (bottomPosition.Y + popupHeight <= screenHeight)
            {
                timeSettingsPopup.Placement = PlacementMode.Bottom;
                timeSettingsPopup.VerticalOffset = desiredOffset;
                timeSettingsPopup.HorizontalOffset = 0;
                return;
            }

            // 2. 오른쪽 하단 배치 시도 (대안 위치)
            var rightBottomPosition = new Point(
                targetPosition.X + targetElement.ActualWidth + desiredOffset,
                targetPosition.Y + targetElement.ActualHeight - popupHeight
            );

            // 오른쪽 하단이 화면 밖으로 나가는지 확인
            if (rightBottomPosition.X + popupWidth <= screenWidth && rightBottomPosition.Y >= 0)
            {
                timeSettingsPopup.Placement = PlacementMode.Custom;
                timeSettingsPopup.CustomPopupPlacementCallback = (popupSize, targetSize, offset) =>
                {
                    var customOffset = new Point(
                        targetElement.ActualWidth + desiredOffset,
                        targetElement.ActualHeight - popupSize.Height
                    );
                    return new[] { new CustomPopupPlacement(customOffset, PopupPrimaryAxis.Horizontal) };
                };
                return;
            }

            // 3. 위쪽 배치 시도
            var topPosition = new Point(
                targetPosition.X,
                targetPosition.Y - popupHeight - desiredOffset
            );

            if (topPosition.Y >= 0)
            {
                timeSettingsPopup.Placement = PlacementMode.Top;
                timeSettingsPopup.VerticalOffset = -desiredOffset;
                timeSettingsPopup.HorizontalOffset = 0;
                return;
            }

            // 4. 왼쪽 배치 시도
            var leftPosition = new Point(
                targetPosition.X - popupWidth - desiredOffset,
                targetPosition.Y
            );

            if (leftPosition.X >= 0)
            {
                timeSettingsPopup.Placement = PlacementMode.Left;
                timeSettingsPopup.HorizontalOffset = -desiredOffset;
                timeSettingsPopup.VerticalOffset = 0;
                return;
            }

            // 5. 마지막 수단: 화면 중앙
            timeSettingsPopup.Placement = PlacementMode.Center;
            timeSettingsPopup.VerticalOffset = 0;
            timeSettingsPopup.HorizontalOffset = 0;
        }

        private void ToggleTime_Unchecked(object sender, RoutedEventArgs e)
        {
            timeSettingsPopup.IsOpen = false;
        }

        private void BtnToday_Click(object sender, RoutedEventArgs e)
        {
            calendar.DisplayDate = DateTime.Today;
            
            // 오늘날짜로 이동 후 토글 버튼에 포커스 주기 (더블클릭 문제 해결)
            toggleTime.Focus();
        }

        private void Calendar_SelectedDatesChanged(object sender, SelectionChangedEventArgs e)
        {
            if (calendar.SelectedDates.Count > 1)
            {
                var minDate = calendar.SelectedDates.Min();
                var maxDate = calendar.SelectedDates.Max();
                // Start/End 자동 입력
                startDateBox.Text = minDate.ToString("yy/MM/dd");
                endDateBox.Text = maxDate.ToString("yy/MM/dd");
                // 시간 기본값 설정
                startTimeBox.SelectedItem = "00:00";
                endTimeBox.SelectedItem = "23:59";
            }
            else if (calendar.SelectedDates.Count == 1)
            {
                var date = calendar.SelectedDates[0];
                if (_activeDateBox != null)
                {
                    _activeDateBox.Text = date.ToString("yy/MM/dd");
                    // 시간 기본값 설정
                    if (_activeDateBox == startDateBox)
                    {
                        startTimeBox.SelectedItem = "00:00";
                    }
                    else if (_activeDateBox == endDateBox)
                    {
                        endTimeBox.SelectedItem = "23:59";
                    }
                }
                toastMessage.Hide();
            }
            else
            {
                toastMessage.Hide();
            }

            // 날짜 선택 후 토글 버튼에 포커스 주기 (더블클릭 문제 해결)
            toggleTime.Focus();
        }

        private void BtnApply_Click(object sender, RoutedEventArgs e)
        {
            // 날짜 유효성 검사
            if (!DateTime.TryParse(startDateBox.Text, out DateTime start) ||
                !DateTime.TryParse(endDateBox.Text, out DateTime end))
            {
                toastMessage.Message = "올바른 날짜 형식을 입력해주세요. (yy/MM/dd)";
                toastMessage.Show();
                return;
            }

            if (start > end)
            {
                toastMessage.Message = "시작 날짜가 종료 날짜보다 늦을 수 없습니다.";
                toastMessage.Show();
                return;
            }

            toastMessage.Hide();
            
            // 시간 정보 추가
            if (toggleTime.IsChecked == true)
            {
                var startTime = startTimeBox.SelectedItem?.ToString();
                var endTime = endTimeBox.SelectedItem?.ToString();
                
                if (!string.IsNullOrEmpty(startTime))
                {
                    var timeParts = startTime.Split(':');
                    if (timeParts.Length == 2 && int.TryParse(timeParts[0], out int hour) && int.TryParse(timeParts[1], out int minute))
                    {
                        start = start.AddHours(hour).AddMinutes(minute);
                    }
                }
                
                if (!string.IsNullOrEmpty(endTime))
                {
                    var timeParts = endTime.Split(':');
                    if (timeParts.Length == 2 && int.TryParse(timeParts[0], out int hour) && int.TryParse(timeParts[1], out int minute))
                    {
                        end = end.AddHours(hour).AddMinutes(minute);
                    }
                }
            }
            
            // 이벤트 발생
            DateTimeFilterChanged?.Invoke(this, new DateTimeFilterChangedEventArgs
            {
                StartDateTime = start,
                EndDateTime = end,
                IncludeTime = toggleTime.IsChecked == true
            });
        }

        private void StartTimeBox_DropDownOpened(object sender, EventArgs e)
        {
            ShowTimePickerForComboBox(startTimeBox);
        }

        private void EndTimeBox_DropDownOpened(object sender, EventArgs e)
        {
            ShowTimePickerForComboBox(endTimeBox);
        }

        private void ShowTimePickerForComboBox(ComboBox comboBox)
        {
            // ComboBox의 기본 드롭다운 닫기
            comboBox.IsDropDownOpen = false;
            
            _activeTimeBox = comboBox;
            _originalTimeValue = comboBox.SelectedItem?.ToString() ?? "00:00";

            // 현재 시간 파싱
            int? initialHour = null;
            int? initialMinute = null;
            if (_originalTimeValue.Contains(":"))
            {
                var parts = _originalTimeValue.Split(':');
                if (int.TryParse(parts[0], out int h)) initialHour = h;
                if (int.TryParse(parts[1], out int m)) initialMinute = m;
            }

            // 초기값 설정
            _selectedHour = initialHour ?? 0;
            _hoverHour = _selectedHour;
            _selectedMinute = initialMinute ?? 0;
            _hoverMinute = _selectedMinute;

            HourDisplayBox.Text = _selectedHour.ToString("D2");
            MinuteDisplayBox.Text = _selectedMinute.ToString("D2");

            // 시간 목록 업데이트
            UpdateHourListBox();
            UpdateMinuteListBox();

            // 팝업 위치 설정 (ComboBox 기준)
            timePickerPopup.PlacementTarget = comboBox;
            timePickerPopup.Placement = PlacementMode.Bottom;
            timePickerPopup.VerticalOffset = 5;
            timePickerPopup.HorizontalOffset = 0;

            // 팝업 열기
            timePickerPopup.IsOpen = true;
        }

        // 시간 선택 관련 메서드들
        private void HourDisplayBox_GotFocus(object sender, RoutedEventArgs e)
        {
            e.Handled = true;  // 이벤트 전파 중단
            if (!HourPopup.IsOpen)
            {
                _selectedHour = _hoverHour;
                UpdateHourListBox();
                HourPopup.IsOpen = true;
                HourListBox.Focus();
            }
        }

        private void MinuteDisplayBox_GotFocus(object sender, RoutedEventArgs e)
        {
            e.Handled = true;  // 이벤트 전파 중단
            if (!MinutePopup.IsOpen)
            {
                _selectedMinute = _hoverMinute;
                UpdateMinuteListBox();
                MinutePopup.IsOpen = true;
                MinuteListBox.Focus();
            }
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
                    item.Background = new SolidColorBrush(Color.FromRgb(0xEE, 0xEE, 0xEE));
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
                int minute = (_hoverMinute + i + 60) % 60;
                var item = new ListBoxItem { Content = minute.ToString(), Tag = minute };
                if (minute == _hoverMinute && i == 0)
                {
                    item.Background = new SolidColorBrush(Color.FromRgb(0xEE, 0xEE, 0xEE));
                    item.FontWeight = FontWeights.Bold;
                }
                MinuteListBox.Items.Add(item);
            }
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

        private void HourListBox_MouseUp(object sender, MouseButtonEventArgs e)
        {
            var listBox = sender as ListBox;
            if (listBox == null) return;

            var point = e.GetPosition(listBox);
            var element = listBox.InputHitTest(point) as DependencyObject;
            while (element != null && !(element is ListBoxItem))
                element = VisualTreeHelper.GetParent(element);

            if (element is ListBoxItem item && item.Tag != null)
            {
                if (int.TryParse(item.Tag.ToString(), out int hour))
                {
                    _selectedHour = hour;
                    _hoverHour = hour;
                    HourDisplayBox.Text = _selectedHour.ToString("D2");
                    
                    // 약간의 지연 후 팝업 닫기
                    Dispatcher.BeginInvoke(new Action(() => 
                    {
                        HourPopup.IsOpen = false;
                    }), System.Windows.Threading.DispatcherPriority.Background);
                }
            }
        }

        private void MinuteListBox_MouseUp(object sender, MouseButtonEventArgs e)
        {
            var listBox = sender as ListBox;
            if (listBox == null) return;

            var point = e.GetPosition(listBox);
            var element = listBox.InputHitTest(point) as DependencyObject;
            while (element != null && !(element is ListBoxItem))
                element = VisualTreeHelper.GetParent(element);

            if (element is ListBoxItem item && item.Tag != null)
            {
                if (int.TryParse(item.Tag.ToString(), out int minute))
                {
                    _selectedMinute = minute;
                    _hoverMinute = minute;
                    MinuteDisplayBox.Text = _selectedMinute.ToString("D2");
                    
                    // 약간의 지연 후 팝업 닫기
                    Dispatcher.BeginInvoke(new Action(() => 
                    {
                        MinutePopup.IsOpen = false;
                    }), System.Windows.Threading.DispatcherPriority.Background);
                }
            }
        }

        private void TimePickerApplyButton_Click(object sender, RoutedEventArgs e)
        {
            // 선택된 시간을 ComboBox에 적용
            if (_activeTimeBox != null)
            {
                var selectedTime = $"{_selectedHour:D2}:{_selectedMinute:D2}";
                _activeTimeBox.SelectedItem = selectedTime;
            }
            
            // 팝업 닫기
            timePickerPopup.IsOpen = false;
            HourPopup.IsOpen = false;
            MinutePopup.IsOpen = false;
        }

        private void TimePickerPopup_Closed(object sender, EventArgs e)
        {
            // 팝업이 닫힐 때 원본 값으로 복원 (적용 버튼을 누르지 않은 경우)
            if (_activeTimeBox != null && _activeTimeBox.SelectedItem?.ToString() != $"{_selectedHour:D2}:{_selectedMinute:D2}")
            {
                _activeTimeBox.SelectedItem = _originalTimeValue;
            }
            
            // 팝업들 닫기
            HourPopup.IsOpen = false;
            MinutePopup.IsOpen = false;
            
            _activeTimeBox = null;
        }

        private void TimeSettingsPopup_Closed(object sender, EventArgs e)
        {
            toggleTime.IsChecked = false;
        }

        private void HourDisplayBox_PreviewMouseWheel(object sender, MouseWheelEventArgs e)
        {
            e.Handled = true;
            if (!HourPopup.IsOpen)
            {
                _selectedHour = _hoverHour;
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
                _selectedMinute = _hoverMinute;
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

        private void Calendar_MouseDoubleClick(object sender, MouseButtonEventArgs e)
        {
            // 더블클릭된 위치의 날짜를 확인
            var point = e.GetPosition(calendar);
            var element = calendar.InputHitTest(point) as DependencyObject;
            
            // CalendarDayButton을 찾을 때까지 상위 요소 탐색
            while (element != null && !(element is CalendarDayButton))
                element = VisualTreeHelper.GetParent(element);
            
            if (element is CalendarDayButton dayButton && dayButton.DataContext is DateTime date)
            {
                // 해당 날짜로 시작과 끝 날짜 설정 (00:00 ~ 23:59)
                var startDateTime = date.Date;  // 00:00
                var endDateTime = date.Date.AddDays(1).AddSeconds(-1);  // 23:59:59
                
                // 이벤트 발생
                DateTimeFilterChanged?.Invoke(this, new DateTimeFilterChangedEventArgs
                {
                    StartDateTime = startDateTime,
                    EndDateTime = endDateTime,
                    IncludeTime = true  // 시간 포함
                });
            }
        }
    }
}
