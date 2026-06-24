'use strict';

const timetoMowYard = 2000;
const timetoWeedEat = 1500;
const timetoTrimHedges = 1000;
const timetoCollectWood = 2500;
const timetoWaterGarden = 500;


//Mowing the yard
function mowYard(name) {

    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            resolve(`${name} mowed the yard.`);
        }, timetoMowYard);
    });
}

//Weedeating the edges of the house and fence line
function weedEat(name) {

    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.1) {
                resolve(`${name} finished using the weed eater.`);
            } else {
                reject(`${name} fell asleep after mowing the yard.`);
            }
        }, timetoWeedEat);

    });
}

//Trimming the hedges
function trimHedges(name) {

    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.15) {
                resolve(`${name} finished trimming the hedges.`);
            } else {
                reject(`${name} fell asleep after weed eating the yard.`);
            }
        }, timetoTrimHedges);

    });
}

//Collect fallen wood for summer night fires
function collectWood(name) {

        return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.2) {
                resolve(`${name} finished collecting wood.`);
            } else {
                reject(`${name} fell asleep after trimming the hedges.`);
            }
        }, timetoCollectWood);

    });
}

//Water the garden
function waterGarden(name) {

            return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.25) {
                resolve(`${name} finished watering the garden.`);
            } else {
                reject(`${name} fell asleep after collecting wood.`);
            }
        }, timetoWaterGarden);

    });
}


// If all the chores are completed successfully, the function should log "PERSON'S NAME finished all their chores!"
function doSummerChores(name) {
  mowYard(name)
    .then((message) => {
      console.log(message);
      return weedEat(name);
    })
    .then((message) => {
      console.log(message);
      return trimHedges(name);
    })
    .then((message) => {
      console.log(message);
      return collectWood(name);
    })
    .then((message) => {
      console.log(message);
      return waterGarden(name);
    })
   .then((message) => {
      console.log(message);
      console.log(`${name} finished all chores.`);
    })
    .catch((error) => {
        console.log(error);
    });
}




doSummerChores('Nadia');
