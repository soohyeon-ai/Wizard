namespace HardwareWizard.Models
{
    /// <summary>
    /// 하드웨어 타입 열거형
    /// </summary>
    public enum HardwareType
    {
        Controller,
        Camera,
        Light,
        FDC,
        ZoomLens,
        Turret
    }

    /// <summary>
    /// 하드웨어 옵션 데이터
    /// </summary>
    public class HardwareOptionData
    {
        public string Name { get; set; }
        public string[] Versions { get; set; }
    }

    /// <summary>
    /// 하드웨어 옵션 데이터 제공 클래스
    /// </summary>
    public static class HardwareOptionsData
    {
        public static HardwareOptionData[] GetOptions(HardwareType type)
        {
            switch (type)
            {
                case HardwareType.Controller:
                    return new[]
                    {
                        new HardwareOptionData { Name = "ACS", Versions = new[] { "3.13.10", "3.12.5", "3.11.2" } },
                        new HardwareOptionData { Name = "AJIN", Versions = new[] { "4.1.6.3", "4.1.5.1", "4.0.2" } }
                    };

                case HardwareType.Camera:
                    return new[]
                    {
                        new HardwareOptionData { Name = "AlliedVision", Versions = new[] { "1.8.5", "1.8.4", "1.7.3" } },
                        new HardwareOptionData { Name = "Basler", Versions = new[] { "6.0.0", "5.2.1", "5.1.0" } },
                        new HardwareOptionData { Name = "NIT", Versions = new[] { "3.2.0", "3.1.5", "3.0.1" } },
                        new HardwareOptionData { Name = "Dalsa", Versions = new[] { "8.5.0", "8.4.2", "8.3.1" } },
                        new HardwareOptionData { Name = "Matrox", Versions = new[] { "10.10", "10.9", "10.8" } }
                    };

                case HardwareType.Light:
                    return new[]
                    {
                        new HardwareOptionData { Name = "ATI2ch", Versions = new[] { "1.8.5", "1.8.4", "1.7.3" } },
                        new HardwareOptionData { Name = "LvsEn", Versions = new[] { "6.0.0", "5.2.1", "5.1.0" } },
                        new HardwareOptionData { Name = "LvsPt", Versions = new[] { "3.2.0", "3.1.5", "3.0.1" } },
                        new HardwareOptionData { Name = "ATI12ch", Versions = new[] { "8.5.0", "8.4.2", "8.3.1" } },
                        new HardwareOptionData { Name = "ATI4ch", Versions = new[] { "10.10", "10.9", "10.8" } },
                        new HardwareOptionData { Name = "DawooRGB", Versions = new[] { "10.10", "10.9", "10.8" } },
                        new HardwareOptionData { Name = "DawooWhite", Versions = new[] { "10.10", "10.9", "10.8" } },
                        new HardwareOptionData { Name = "KwangwooHaloge", Versions = new[] { "10.10", "10.9", "10.8" } },
                        new HardwareOptionData { Name = "KwangwooWhite", Versions = new[] { "10.10", "10.9", "10.8" } },
                        new HardwareOptionData { Name = "RevoxRGB", Versions = new[] { "10.10", "10.9", "10.8" } }
                    };

                case HardwareType.FDC:
                    return new[]
                    {
                        new HardwareOptionData { Name = "TK4S", Versions = new[] { "1.0.0", "0.9.5", "0.9.0" } }
                    };

                case HardwareType.ZoomLens:
                    return new[]
                    {
                        new HardwareOptionData { Name = "ATI", Versions = new[] { "1.0.0", "0.9.5", "0.9.0" } },
                        new HardwareOptionData { Name = "QT", Versions = new[] { "1.0.0", "0.9.5", "0.9.0" } }
                    };

                case HardwareType.Turret:
                    return new[]
                    {
                        new HardwareOptionData { Name = "Olympus", Versions = new[] { "1.0.0", "0.9.5", "0.9.0" } },
                        new HardwareOptionData { Name = "Xenax", Versions = new[] { "1.0.0", "0.9.5", "0.9.0" } }
                    };

                default:
                    return new HardwareOptionData[0];
            }
        }
    }
}

