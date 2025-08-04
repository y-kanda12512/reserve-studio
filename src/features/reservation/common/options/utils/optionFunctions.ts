import { StoreEquipment } from "@/features/entries/equipment/types";

export const groupEquipmentsByCategory = (equipments: StoreEquipment[]): Record<string, StoreEquipment[]> => {
    return equipments.reduce((acc: Record<string, StoreEquipment[]>, equipment: StoreEquipment) => {
        const category = equipment.categoryName;

        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(equipment);

        return acc;
    }, {});
};
