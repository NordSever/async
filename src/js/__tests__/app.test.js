  import '../app';
  import GameSavingLoader from '../GameSavingLoader';



test('GameSavingLoader должен успешно загружать игровое сохранение', async () => {
  
  const gameSaving = await GameSavingLoader.load();
    
    expect(gameSaving).toBeDefined();
    expect(typeof gameSaving).toBe('object');
    expect(global.gameSavingResult).toEqual(gameSaving);
  
});