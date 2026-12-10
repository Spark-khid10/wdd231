export async function getBreeds() {
  try {
    const response = await fetch("data/breeds.json");

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Could not load the breed data:", error);
    return [];
  }
}