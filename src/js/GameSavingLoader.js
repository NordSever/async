import read from './reader'; 
import json from './parser'; 

export class GameSaving {
  constructor(data) {
    this.id = data.id;
    this.created = data.created;
    this.userInfo = data.userInfo;
  }
}

  export default class GameSavingLoader {
    static async load() {
      try {
        const arrayBuffer = await read();
        const jsonString = await json(arrayBuffer);
  
        // return JSON.parse(jsonString);
        const parsedData = JSON.parse(jsonString)

        return new GameSaving({
          id: parsedData.id,
          created: parsedData.created,
          userInfo: {
            id: parsedData.userInfo.id,
            name: parsedData.userInfo.name,
            level: parsedData.userInfo.level,
            points: parsedData.userInfo.points,
        }
      });
        

      } 
      catch (e)  {
        throw new Error(e.message);
      }
    }
  } 
    
    

    