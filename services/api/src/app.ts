import { coreModules } from "./modules/core";
import { industryTemplates } from "./modules/core";

export const createApp = () => ({
  describe() {
    return {
      name: "Casa Viva ERP API",
      architecture: "modular-monolith",
      coreModules,
      industryTemplates: industryTemplates.map((template) => ({
        code: template.code,
        name: template.name,
        productTypes: template.productTypes.map((productType) => productType.code),
      })),
    };
  },
});
