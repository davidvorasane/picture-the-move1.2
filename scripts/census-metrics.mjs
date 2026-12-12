
export function buildCityMetrics(row) {
  return {
    cityProfile: {
      totalPopulation: Number(row.DP05_0001E),
      malePopulationPercentage: Number(row.DP05_0002PE),
      femalePopulationPercentage: Number(row.DP05_0003PE),
      medianAge: Number(row.DP05_0018E),
      under18Percentage: Number(row.DP05_0019PE),
      age65PlusPercentage: Number(row.DP05_0024PE)
    },

    housing: {
      occupiedHousingUnitsPercentage: Number(row.DP04_0002PE),
      vacantHousingUnitsPercentage: Number(row.DP04_0003PE),
      homeownerVacancyRate: Number(row.DP04_0004E),
      rentalVacancyRate: Number(row.DP04_0005E),
      ownerOccupiedPercentage: Number(row.DP04_0046PE),
      renterOccupiedPercentage: Number(row.DP04_0047PE),
      averageOwnerOccupiedHouseholdSize: Number(row.DP04_0048E),
      averageRenterOccupiedHouseholdSize: Number(row.DP04_0049E),
      medianHomeValue: Number(row.DP04_0089E),
      medianGrossRent: Number(row.DP04_0134E),
      rentLessThan15PercentOfIncome: Number(row.DP04_0137PE),
      rent15To19_9PercentOfIncome: Number(row.DP04_0138PE),
      rent20To24_9PercentOfIncome: Number(row.DP04_0139PE),
      rent25To29_9PercentOfIncome: Number(row.DP04_0140PE),
      rent30To34_9PercentOfIncome: Number(row.DP04_0141PE),
      rent35PercentOrMoreOfIncome: Number(row.DP04_0142PE)
    },

    households: {
      marriedCoupleHouseholdsPercentage: Number(row.DP02_0002PE),
      maleHouseholderNoSpousePercentage: Number(row.DP02_0006PE),
      femaleHouseholderNoSpousePercentage: Number(row.DP02_0010PE),
      householdsWithPeopleUnder18Percentage: Number(row.DP02_0014PE),
      householdsWithPeople65PlusPercentage: Number(row.DP02_0015PE),
      averageHouseholdSize: Number(row.DP02_0016E),
      averageFamilySize: Number(row.DP02_0017E)
    },

    demographics: {
      hispanicOrLatinoPercentage: Number(row.DP05_0090PE),
      nonHispanicWhitePercentage: Number(row.DP05_0096PE),
      nonHispanicBlackPercentage: Number(row.DP05_0097PE),
      nonHispanicAmericanIndianOrAlaskaNativePercentage: Number(row.DP05_0098PE),
      nonHispanicAsianPercentage: Number(row.DP05_0099PE),
      nonHispanicNativeHawaiianOrPacificIslanderPercentage: Number(row.DP05_0100PE),
      nonHispanicSomeOtherRacePercentage: Number(row.DP05_0101PE)
    },

    economy: {
      laborForceParticipationPercentage: Number(row.DP03_0002PE),
      medianHouseholdIncome: Number(row.DP03_0062E),
      meanHouseholdIncome: Number(row.DP03_0063E),
      medianFamilyIncome: Number(row.DP03_0086E),
      meanFamilyIncome: Number(row.DP03_0087E)
    },

    transportation: {
      driveAlonePercentage: Number(row.DP03_0019PE),
      carpoolPercentage: Number(row.DP03_0020PE),
      publicTransportationPercentage: Number(row.DP03_0021PE),
      walkedPercentage: Number(row.DP03_0022PE),
      otherMeansPercentage: Number(row.DP03_0023PE),
      workedFromHomePercentage: Number(row.DP03_0024PE),
      meanCommuteTimeMinutes: Number(row.DP03_0025E)
    },

    education: {
      populationAge25Plus: Number(row.B15003_001E),
      bachelorsDegree: Number(row.B15003_022E),
      mastersDegree: Number(row.B15003_023E),
      professionalSchoolDegree: Number(row.B15003_024E),
      doctorateDegree: Number(row.B15003_025E)
    },

    vehicleAvailability: {
      totalHouseholds: Number(row.B08201_001E),
      noVehicles: Number(row.B08201_002E),
      oneVehicle: Number(row.B08201_003E),
      twoVehicles: Number(row.B08201_004E),
      threeVehicles: Number(row.B08201_005E),
      fourOrMoreVehicles: Number(row.B08201_006E)
    }
  };
}
