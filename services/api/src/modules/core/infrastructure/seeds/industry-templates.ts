import type { IndustryTemplateProps } from "../../domain/industry-template";

const tenantId = "template-tenant";

export const industryTemplates: IndustryTemplateProps[] = [
  {
    tenantId,
    code: "window-coverings",
    name: "Persianas, cortinas y toldos",
    description:
      "Productos textiles o mecanicos configurados por medidas, coleccion, material, mecanismo e instalacion.",
    status: "published",
    workflows: ["standard-made-to-order", "installation-required"],
    productTypes: [
      {
        code: "roller-shade",
        name: "Persiana enrollable",
        defaultRuleSetCodes: ["area-pricing", "max-dimensions"],
        attributes: [
          requiredMeasurement("width", "Ancho"),
          requiredMeasurement("height", "Alto"),
          requiredOption("material", "Material"),
          optionalOption("motor", "Motor"),
          optionalOption("installation_type", "Tipo de instalacion"),
        ],
      },
    ],
  },
  {
    tenantId,
    code: "windows-and-glass",
    name: "Ventanas y vidrios",
    description:
      "Productos configurados por vano, perfileria, vidrio, espesor, apertura y condiciones de instalacion.",
    status: "published",
    workflows: ["technical-survey", "fabrication", "installation-required"],
    productTypes: [
      {
        code: "sliding-window",
        name: "Ventana corrediza",
        defaultRuleSetCodes: ["area-pricing", "glass-thickness-validation"],
        attributes: [
          requiredMeasurement("width", "Ancho"),
          requiredMeasurement("height", "Alto"),
          requiredOption("glass_type", "Tipo de vidrio"),
          requiredOption("frame_color", "Color de marco"),
          requiredOption("opening_type", "Tipo de apertura"),
        ],
      },
    ],
  },
  {
    tenantId,
    code: "custom-furniture",
    name: "Muebles, closets y cocinas integrales",
    description:
      "Muebles fabricados por modulo, material, herrajes, acabados, planos y ensamble.",
    status: "published",
    workflows: ["design-approval", "cutting", "assembly", "installation-required"],
    productTypes: [
      {
        code: "linear-kitchen",
        name: "Cocina integral lineal",
        defaultRuleSetCodes: ["linear-meter-pricing", "hardware-bom"],
        attributes: [
          requiredMeasurement("linear_meters", "Metros lineales"),
          requiredMeasurement("height", "Alto"),
          requiredMeasurement("depth", "Profundidad"),
          requiredOption("board_material", "Material tablero"),
          optionalOption("countertop", "Cubierta"),
          optionalNumber("drawer_count", "Cantidad de cajones"),
        ],
      },
    ],
  },
  {
    tenantId,
    code: "solar-energy",
    name: "Paneles solares",
    description:
      "Sistemas calculados por consumo, potencia, inversor, estructura, ubicacion y permisos tecnicos.",
    status: "published",
    workflows: ["technical-study", "design-approval", "installation-required", "certification"],
    productTypes: [
      {
        code: "residential-solar-system",
        name: "Sistema solar residencial",
        defaultRuleSetCodes: ["energy-sizing", "inverter-compatibility"],
        attributes: [
          optionalNumber("monthly_consumption_kwh", "Consumo mensual kWh"),
          optionalNumber("target_coverage_percent", "Cobertura objetivo"),
          requiredOption("roof_type", "Tipo de cubierta"),
          requiredOption("grid_type", "Tipo de red"),
        ],
      },
    ],
  },
];

function requiredMeasurement(code: string, label: string) {
  return {
    code,
    label,
    dataType: "measurement" as const,
    required: true,
    unit: "cm",
  };
}

function requiredOption(code: string, label: string) {
  return {
    code,
    label,
    dataType: "option" as const,
    required: true,
  };
}

function optionalOption(code: string, label: string) {
  return {
    code,
    label,
    dataType: "option" as const,
    required: false,
  };
}

function optionalNumber(code: string, label: string) {
  return {
    code,
    label,
    dataType: "number" as const,
    required: false,
  };
}
