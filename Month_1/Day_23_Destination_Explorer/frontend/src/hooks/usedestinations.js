

function useDestinations(
  destinations,
  search,
  category,
  region,
  budget
) {
  return destinations.filter((destination) => {
    const searchMatch =
      destination.name.toLowerCase().includes(search.toLowerCase()) ||
      destination.location.toLowerCase().includes(search.toLowerCase());

    const categoryMatch =
      category === "All" || destination.category === category;

    const regionMatch =
      region === "All" ||
      destination.location.toLowerCase().includes(region.toLowerCase());

    const budgetMatch =
      budget === "All" || destination.price <= Number(budget);

    return (
      searchMatch &&
      categoryMatch &&
      regionMatch &&
      budgetMatch
    );
  });
}

export default useDestinations;
