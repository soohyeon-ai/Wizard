using System;
using System.ComponentModel;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Controls.Primitives;
using System.Windows.Threading;
using System.Linq;

namespace UserControlsLib.Controls
{
    /// <summary>
    /// DateTimeFilterButton.xaml에 대한 상호 작용 논리
    /// </summary>
    public partial class DateTimeFilterButton : UserControl
    {
        #region 의존속성

        public static readonly DependencyProperty SelectedStartDateTimeProperty =
            DependencyProperty.Register(
                "SelectedStartDateTime",
                typeof(DateTime?),
                typeof(DateTimeFilterButton),
                new PropertyMetadata(null, OnSelectedDateTimeChanged));

        public static readonly DependencyProperty SelectedEndDateTimeProperty =
            DependencyProperty.Register(
                "SelectedEndDateTime",
                typeof(DateTime?),
                typeof(DateTimeFilterButton),
                new PropertyMetadata(null, OnSelectedDateTimeChanged));

        public static readonly DependencyProperty IncludeTimeProperty =
            DependencyProperty.Register(
                "IncludeTime",
                typeof(bool),
                typeof(DateTimeFilterButton),
                new PropertyMetadata(false, OnIncludeTimeChanged));

        public static readonly DependencyProperty ButtonWidthProperty =
            DependencyProperty.Register(
                "ButtonWidth",
                typeof(double),
                typeof(DateTimeFilterButton),
                new PropertyMetadata(138.0));

        #endregion

        #region 속성

        public DateTime? SelectedStartDateTime
        {
            get { return (DateTime?)GetValue(SelectedStartDateTimeProperty); }
            set { SetValue(SelectedStartDateTimeProperty, value); }
        }

        public DateTime? SelectedEndDateTime
        {
            get { return (DateTime?)GetValue(SelectedEndDateTimeProperty); }
            set { SetValue(SelectedEndDateTimeProperty, value); }
        }

        public bool IncludeTime
        {
            get { return (bool)GetValue(IncludeTimeProperty); }
            set { SetValue(IncludeTimeProperty, value); }
        }

        public double ButtonWidth
        {
            get { return (double)GetValue(ButtonWidthProperty); }
            set { SetValue(ButtonWidthProperty, value); }
        }

        #endregion

        #region 이벤트

        public event EventHandler<DateTimeFilterChangedEventArgs> DateTimeFilterChanged;

        #endregion

        public DateTimeFilterButton()
        {
            InitializeComponent();
            
            // 기본값 설정 (오늘 날짜)
            if (SelectedStartDateTime == null)
            {
                SelectedStartDateTime = DateTime.Today;
            }

            // 버튼 텍스트 업데이트
            UpdateButtonText();

            // 팝업 외부 클릭 시 닫기
            calendarPopup.Closed += CalendarPopup_Closed;
            
            // CalendarWithDayTime의 이벤트 구독
            calendarControl.DateTimeFilterChanged += CalendarControl_DateTimeFilterChanged;
            
            // 성능 최적화: 캘린더 컨트롤을 미리 초기화
            InitializeCalendarControl();
        }

        private void InitializeCalendarControl()
        {
            // 캘린더 컨트롤을 미리 로드하여 첫 클릭 시 지연 방지
            calendarControl.Visibility = Visibility.Visible;
            calendarControl.Measure(new Size(300, 400));
            calendarControl.Arrange(new Rect(0, 0, 300, 400));
        }

        private void DateTimeButton_Click(object sender, RoutedEventArgs e)
        {
            // 즉시 팝업 상태 토글
            calendarPopup.IsOpen = !calendarPopup.IsOpen;

            if (calendarPopup.IsOpen)
            {
                // UI 스레드 블로킹 방지를 위해 Dispatcher.BeginInvoke 사용
                Dispatcher.BeginInvoke(new Action(() =>
                {
                    // 기존 선택된 날짜가 있으면 캘린더에 설정
                    if (SelectedStartDateTime.HasValue)
                    {
                        calendarControl.calendar.SelectedDate = SelectedStartDateTime.Value;
                    }

                    // 토글을 항상 OFF로 초기화
                    calendarControl.toggleTime.IsChecked = false;
                }), System.Windows.Threading.DispatcherPriority.Loaded);
            }
        }

        private void CalendarControl_DateTimeFilterChanged(object sender, DateTimeFilterChangedEventArgs e)
        {
            // 선택된 날짜/시간 설정
            SelectedStartDateTime = e.StartDateTime;
            SelectedEndDateTime = e.EndDateTime;
            IncludeTime = e.IncludeTime;
            
            // 팝업 닫기
            calendarPopup.IsOpen = false;
        }

        private void CalendarPopup_Closed(object sender, EventArgs e)
        {
            // 팝업이 닫힐 때 선택된 날짜가 있으면 적용
            if (calendarControl.calendar.SelectedDates.Count > 0)
            {
                var start = calendarControl.calendar.SelectedDates.Min();
                var end = calendarControl.calendar.SelectedDates.Max();

                // 시간 정보 추가
                if (calendarControl.toggleTime.IsChecked == true)
                {
                    var startTime = calendarControl.startTimeBox.SelectedItem?.ToString();
                    var endTime = calendarControl.endTimeBox.SelectedItem?.ToString();
                    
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

                // 선택된 날짜/시간 설정
                SelectedStartDateTime = start;
                SelectedEndDateTime = end;
                IncludeTime = calendarControl.toggleTime.IsChecked == true;
                
                // 버튼 텍스트 업데이트
                UpdateButtonText();
                
                // 이벤트 발생
                RaiseDateTimeFilterChanged();
            }
        }

        private static void OnSelectedDateTimeChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            var control = d as DateTimeFilterButton;
            control?.UpdateButtonText();
            control?.RaiseDateTimeFilterChanged();
        }

        private static void OnIncludeTimeChanged(DependencyObject d, DependencyPropertyChangedEventArgs e)
        {
            var control = d as DateTimeFilterButton;
            control?.UpdateButtonText();
        }

        private void UpdateButtonText()
        {
            string displayText = GetDisplayText();
            dateTimeButton.Content = displayText;
            dateTimeButton.Width = ButtonWidth;
        }

        private string GetDisplayText()
        {
            if (!SelectedStartDateTime.HasValue)
                return "날짜 선택";

            if (SelectedEndDateTime.HasValue && SelectedStartDateTime.Value != SelectedEndDateTime.Value)
            {
                // 범위 선택
                string startText = FormatDateTime(SelectedStartDateTime.Value, IncludeTime);
                string endText = FormatDateTime(SelectedEndDateTime.Value, IncludeTime);
                return $"{startText} ~ {endText}";
            }
            else
            {
                // 단일 날짜 선택
                return FormatDateTime(SelectedStartDateTime.Value, IncludeTime);
            }
        }

        private string FormatDateTime(DateTime dateTime, bool includeTime)
        {
            if (includeTime)
            {
                return dateTime.ToString("MM/dd").Replace("-", "/"); // MM/dd H:mm 에서 변경
            }
            else
            {
                return dateTime.ToString("MM/dd").Replace("-", "/");
            }
        }

        private void RaiseDateTimeFilterChanged()
        {
            DateTimeFilterChanged?.Invoke(this, new DateTimeFilterChangedEventArgs
            {
                StartDateTime = SelectedStartDateTime,
                EndDateTime = SelectedEndDateTime,
                IncludeTime = IncludeTime
            });
        }
    }

    public class DateTimeFilterChangedEventArgs : EventArgs
    {
        public DateTime? StartDateTime { get; set; }
        public DateTime? EndDateTime { get; set; }
        public bool IncludeTime { get; set; }
    }
} 