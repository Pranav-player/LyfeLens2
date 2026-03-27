export const getAction = (condition) => {
  switch (condition) {
    case "cardiac_arrest":
      return {
        overlay: "chest_compression",
        voice: "Press down firmly. Follow the rhythm.",
      };

    case "choking":
      return {
        overlay: "heimlich",
        voice: "Pull sharply inward and upward.",
      };

    case "seizure":
      return {
        overlay: "clear_space",
        voice: "Do not hold them. Clear the space.",
      };

    case "unconscious_breathing":
      return {
        overlay: "recovery_position",
        voice: "Roll them gently onto their side.",
      };

    case "stroke":
      return {
        overlay: "fast_test",
        voice: "Call 112 NOW. Keep them still.",
      };

    default:
      return {
        overlay: null,
        voice: "",
      };
  }
};