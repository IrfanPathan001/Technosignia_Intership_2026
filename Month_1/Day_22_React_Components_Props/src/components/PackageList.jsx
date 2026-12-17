
import PackageCard from "./PackageCard";

function PackageList({ packages }) {

  return (
    <div className="package-container">

      {packages.map((tourPackage) => (

        <PackageCard
          key={tourPackage.id}
          tourPackage={tourPackage}
        />

      ))}

    </div>
  );
}

export default PackageList;
