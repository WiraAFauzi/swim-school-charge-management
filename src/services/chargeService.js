import { mockCharges } from "../data/mockCharges";

let charges = [...mockCharges];

export const chargeService = {
  getCharges() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([...charges]);
      }, 400);
    });
  },

  addCharge(newCharge) {
    return new Promise((resolve) => {
      setTimeout(() => {
        charges.push(newCharge);
        resolve(newCharge);
      }, 400);
    });
  },

  updateCharge(updatedCharge) {
    return new Promise((resolve) => {
      setTimeout(() => {
        charges = charges.map((c) =>
          c.charge_id === updatedCharge.charge_id ? updatedCharge : c
        );
        resolve(updatedCharge);
      }, 400);
    });
  },

  deleteCharge(chargeId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        charges = charges.filter((c) => c.charge_id !== chargeId);
        resolve(true);
      }, 400);
    });
  },
};
