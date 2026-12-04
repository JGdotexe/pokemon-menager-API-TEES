import {
  IPokeApiGateway,
  PokeApiPokemonDTO,
} from '@application/gateways/pokeApi.gateway';
import { AppError } from '@domain/errors/app.error';
import { env } from '@infrastructure/config/env';

export class PokeApiProvider implements IPokeApiGateway {
  async searchPokemon(name: string): Promise<PokeApiPokemonDTO | null> {
    try {
      const response = await fetch(
        `${env.POKEAPI_BASE_URL}/pokemon/${encodeURIComponent(name.toLowerCase().trim())}`,
      );

      if (response.status === 404) {
        return null;
      }

      if (!response.ok) {
        throw new AppError('Erro ao consultar a PokéAPI.', 502);
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data: any = await response.json();

      const hp =
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data.stats?.find((s: any) => s.stat.name === 'hp')?.base_stat ?? 35;
      const attack =
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data.stats?.find((s: any) => s.stat.name === 'attack')?.base_stat ?? 50;
      const defense =
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data.stats?.find((s: any) => s.stat.name === 'defense')?.base_stat ??
        40;

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const types: string[] = (data.types ?? []).map((t: any) =>
        String(t.type.name).toUpperCase(),
      );

      const spriteUrl: string | null =
        data.sprites?.other?.['official-artwork']?.front_default ??
        data.sprites?.front_default ??
        null;

      return {
        id: Number(data.id),
        name: String(data.name).toUpperCase(),
        types,
        hp: Number(hp),
        attack: Number(attack),
        defense: Number(defense),
        spriteUrl,
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }
      throw new AppError('Falha ao comunicar com a PokéAPI.', 502);
    }
  }
}
