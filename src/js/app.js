import GameSavingLoader from './GameSavingLoader';

(async () => {
      const gameSaving = await GameSavingLoader.load();
      // console.log(gameSaving);
      global.gameSavingResult = gameSaving;
      return gameSaving;
      })();



