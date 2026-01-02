import { useState, useEffect } from "react";
import { Hardware, HardwareType } from "../App";

interface ConfigPanelProps {
  hardware: Hardware | null;
  onUpdate: (config: Hardware["config"]) => void;
}

const getDefaultConfig = (
  type: HardwareType,
): Hardware["config"] => {
  switch (type) {
    case "Controller":
      return {
        ip: "127.0.0.1",
        port: "701",
        axisCount: 5,
        inputCount: 32,
        outputCount: 32,
      };
    case "Camera":
      return {
        index: 0,
      };
    case "Light":
      return {
        portName: "COM1",
      };
    case "FDC":
      return {
        fdcType: "None",
        digit: 0,
        min: 0,
        max: 0,
      };
    case "ZoomLens":
    case "Turret":
      return {
        portName: "COM1",
      };
    default:
      return {};
  }
};

export const ConfigPanel = ({
  hardware,
  onUpdate,
}: ConfigPanelProps) => {
  const [config, setConfig] = useState(
    hardware?.config ||
      getDefaultConfig(hardware?.type || "Controller"),
  );

  useEffect(() => {
    if (hardware) {
      setConfig(
        hardware.config || getDefaultConfig(hardware.type),
      );
    }
  }, [hardware]);

  const handleChange = (
    field: string,
    value: string | number,
  ) => {
    const newConfig = { ...config, [field]: value };
    setConfig(newConfig);
    onUpdate(newConfig);
  };

  const handleAutoSearch = () => {
    alert("자동 검색 기능이 실행됩니다.");
  };

  // 하드웨어가 선택되지 않았을 때 빈 상태 표시
  if (!hardware) {
    return (
      <div
        className="bg-card border border-border rounded-[var(--radius-lg)] w-[330px] flex items-center justify-center"
        style={{ minHeight: "500px" }}
      >
        <div className="flex flex-col items-center gap-4">
          <svg
            className="size-16"
            viewBox="0 0 64 64"
            fill="none"
          >
            <circle
              cx="32"
              cy="32"
              r="32"
              fill="var(--color-secondary)"
            />
            <circle
              cx="29"
              cy="29"
              r="10"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              fill="none"
            />
            <path
              d="M36.5 36.5L42 42"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <p className="text-muted-foreground">
            설정할 하드웨어를 선택하세요
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-[var(--radius-lg)] w-[330px] p-0 flex flex-col">
      {/* Header Section */}
      <div className="p-[24px] border-b-[0.8px] border-border rounded-t-[var(--radius-lg)] flex-shrink-0">
        <h5
          style={{
            fontSize: "var(--text-h5)",
            fontWeight: "var(--font-weight-semibold)",
            color: "var(--color-gray-800)",
            marginBottom: "4px",
          }}
        >
          설정
        </h5>

        {/* Hardware Info */}
        <div className="flex items-center gap-[8px]">
          <span
            style={{
              fontSize: "var(--text-base)",
              fontWeight: "var(--font-weight-medium)",
              color: "var(--color-foreground)",
            }}
          >
            {hardware.name} #1
          </span>
          <span
            className="bg-secondary text-secondary-foreground px-[6px] rounded-[var(--radius-md)] flex items-center"
            style={{ fontSize: "10px", height: "19px" }}
          >
            v{hardware.version}
          </span>
        </div>
      </div>

      {/* Form Fields Section */}
      <div className="p-[24px] flex flex-col">
        {/* Controller Fields */}
        {hardware.type === "Controller" && (
          <>
            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              IP
            </label>
            <input
              type="text"
              value={config.ip || ""}
              onChange={(e) =>
                handleChange("ip", e.target.value)
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="127.0.0.1"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />

            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              Port
            </label>
            <input
              type="text"
              value={config.port || ""}
              onChange={(e) =>
                handleChange("port", e.target.value)
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="701"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />

            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              AxisCount
            </label>
            <input
              type="text"
              value={config.axisCount || ""}
              onChange={(e) =>
                handleChange(
                  "axisCount",
                  parseInt(e.target.value) || 0,
                )
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="5"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />

            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              InputCount
            </label>
            <input
              type="text"
              value={config.inputCount || ""}
              onChange={(e) =>
                handleChange(
                  "inputCount",
                  parseInt(e.target.value) || 0,
                )
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="32"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />

            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              OutputCount
            </label>
            <input
              type="text"
              value={config.outputCount || ""}
              onChange={(e) =>
                handleChange(
                  "outputCount",
                  parseInt(e.target.value) || 0,
                )
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="32"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />

            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              Module Search
            </label>
            <button
              onClick={handleAutoSearch}
              className="w-full h-10 bg-sidebar text-sidebar-foreground rounded-[var(--radius-md)]"
              style={{
                fontSize: "var(--text-sm)",
                fontWeight: "var(--font-weight-medium)",
              }}
            >
              Auto Search
            </button>
          </>
        )}

        {/* Camera Fields */}
        {hardware.type === "Camera" && (
          <>
            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              Index
            </label>
            <input
              type="text"
              value={config.index || ""}
              onChange={(e) =>
                handleChange(
                  "index",
                  parseInt(e.target.value) || 0,
                )
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="0"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />
          </>
        )}

        {/* Light Fields */}
        {hardware.type === "Light" && (
          <>
            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              PortName
            </label>
            <input
              type="text"
              value={config.portName || ""}
              onChange={(e) =>
                handleChange("portName", e.target.value)
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="COM1"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />
          </>
        )}

        {/* FDC Fields */}
        {hardware.type === "FDC" && (
          <>
            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              FDCType
            </label>
            <input
              type="text"
              value={config.fdcType || ""}
              onChange={(e) =>
                handleChange("fdcType", e.target.value)
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="None"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />

            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              Digit
            </label>
            <input
              type="text"
              value={config.digit || ""}
              onChange={(e) =>
                handleChange(
                  "digit",
                  parseInt(e.target.value) || 0,
                )
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="0"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />

            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              Min
            </label>
            <input
              type="text"
              value={config.min || ""}
              onChange={(e) =>
                handleChange(
                  "min",
                  parseInt(e.target.value) || 0,
                )
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="0"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />

            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              Max
            </label>
            <input
              type="text"
              value={config.max || ""}
              onChange={(e) =>
                handleChange(
                  "max",
                  parseInt(e.target.value) || 0,
                )
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="0"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />
          </>
        )}

        {/* ZoomLens & Turret Fields */}
        {(hardware.type === "ZoomLens" ||
          hardware.type === "Turret") && (
          <>
            <label
              style={{
                fontSize: "var(--text-subtitle2)",
                fontWeight: "var(--font-weight-normal)",
                color: "var(--color-gray-800)",
                marginBottom: "8px",
              }}
            >
              PortName
            </label>
            <input
              type="text"
              value={config.portName || ""}
              onChange={(e) =>
                handleChange("portName", e.target.value)
              }
              className="w-full h-9 bg-input-background border border-border rounded-[var(--radius-lg)] px-3 text-foreground mb-4"
              placeholder="COM1"
              style={{
                fontSize: "var(--text-base)",
                fontWeight: "var(--font-weight-normal)",
              }}
            />
          </>
        )}
      </div>
    </div>
  );
};