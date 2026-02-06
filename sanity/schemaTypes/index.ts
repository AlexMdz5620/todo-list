import { type SchemaTypeDefinition } from "sanity";
import { serviceType } from "./serviceType";
import { landingType } from "./landingType";
import { settingsType } from "./settingsType";
import { planType } from "./planType";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [serviceType, landingType, settingsType, planType],
};
