'use strict';

const timetoMowYard = 2000;
const timetoWeedEat = 1500;
const timetoTrimHedges = 1000;
const timetoCollectWood = 2500;
const timetoWaterGarden = 500;


//Mowing the yard
function mowYard(name, callback) {
  setTimeout(() => {
    console.log(`${name} mowed the yard.`);
    callback(name);
  }, timetoMowYard);
}


//Weedeating the edges of the house and fence line
function weedEat(name, callback) {
  setTimeout(() => {
    if (Math.random() > 0.1) {
      console.log(`${name} finished using the weed eater.`);
      callback(name);
    } else {
      console.log(`${name} fell asleep after mowing the yard.`);
    }
  }, timetoWeedEat);
}

//Trimming the hedges
function trimHedges(name, callback) {
  setTimeout(() => {
    if (Math.random() > 0.15) {
      console.log(`${name} finished trimming the hedges.`);
      callback(name);
    } else {
      console.log(`${name} fell asleep after weed eating the yard.`);
    }
  }, timetoTrimHedges);
}

//Collect fallen wood for summer night fires
function collectWood(name, callback) {
  setTimeout(() => {
    if (Math.random() > 0.2) {
      console.log(`${name} finished collecting wood.`);
      callback(name);
    } else {
      console.log(`${name} fell asleep after trimming the hedges.`);
    }
  }, timetoCollectWood);
}

//Water the garden
function waterGarden(name, callback) {
  setTimeout(() => {
    if (Math.random() > 0.25) {
      console.log(`${name} finished watering the garden.`);
      callback(name);
    } else {
      console.log(`${name} fell asleep after collecting wood.`);
    }
  }, timetoWaterGarden);
}


// If all the chores are completed successfully, the function should log "PERSON'S NAME finished all their chores!"
function doSummerChores(name) {
  mowYard(name, () => {
    weedEat(name, () => {
      trimHedges(name, () => {
        collectWood(name, () => {
          waterGarden(name, () => {
            console.log(`${name} finished all chores.`);
          });
        });
      });
    });
  });
}



doSummerChores('Nadia');
