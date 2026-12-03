import { Request, Response } from 'express';
import { CreatePokemonUseCase } from '@application/useCases/createPokemon';
import { ListPokemonsUseCase } from '@application/useCases/listPokemons';
import { GetPokemonByIdUseCase } from '@application/useCases/getPokemonById';
import { UpdatePokemonUseCase } from '@application/useCases/updatePokemon';
import { DeletePokemonUseCase } from '@application/useCases/deletePokemon';

export class PokemonController {
  constructor(
    private createPokemonUseCase: CreatePokemonUseCase,
    private listPokemonsUseCase: ListPokemonsUseCase,
    private getPokemonByIdUseCase: GetPokemonByIdUseCase,
    private updatePokemonUseCase: UpdatePokemonUseCase,
    private deletePokemonUseCase: DeletePokemonUseCase,
  ) {}

  async create(req: Request, res: Response): Promise<Response> {
    const { id, name, type, level, hp, attack, defense, trainerId } = req.body;

    const pokemon = await this.createPokemonUseCase.execute({
      id,
      name,
      type,
      level: level !== undefined ? Number(level) : undefined,
      hp: hp !== undefined ? Number(hp) : undefined,
      attack: attack !== undefined ? Number(attack) : undefined,
      defense: defense !== undefined ? Number(defense) : undefined,
      trainerId,
    });

    return res.status(201).json({
      message: 'Pokémon cadastrado com sucesso!',
      data: pokemon.toJSON(),
    });
  }

  async list(req: Request, res: Response): Promise<Response> {
    const { type, page, limit } = req.query;

    const pageNum = page ? Number(page) : undefined;
    const limitNum = limit ? Number(limit) : undefined;

    const pokemons = await this.listPokemonsUseCase.execute({
      type: type ? String(type) : undefined,
      page: pageNum,
      limit: limitNum,
    });

    if (pageNum !== undefined || limitNum !== undefined) {
      return res.status(200).json({
        data: pokemons.map((pokemon) => pokemon.toJSON()),
        meta: {
          page: pageNum ?? 1,
          limit: limitNum ?? 10,
          total: pokemons.length,
        },
      });
    }

    return res.status(200).json({
      data: pokemons.map((pokemon) => pokemon.toJSON()),
    });
  }

  async getById(req: Request, res: Response): Promise<Response> {
    const id = String(req.params.id);

    const pokemon = await this.getPokemonByIdUseCase.execute(id);

    return res.status(200).json({
      data: pokemon.toJSON(),
    });
  }

  async update(req: Request, res: Response): Promise<Response> {
    const id = String(req.params.id);
    const { name, type, level, hp, attack, defense } = req.body;

    const pokemon = await this.updatePokemonUseCase.execute(id, {
      name,
      type,
      hp: hp !== undefined ? Number(hp) : undefined,
      attack: attack !== undefined ? Number(attack) : undefined,
      defense: defense !== undefined ? Number(defense) : undefined,
    });

    if (level !== undefined) {
      pokemon.updateLevel(Number(level));
    }

    return res.status(200).json({
      message: 'Pokémon atualizado com sucesso!',
      data: pokemon.toJSON(),
    });
  }

  async delete(req: Request, res: Response): Promise<Response> {
    const id = String(req.params.id);

    await this.deletePokemonUseCase.execute(id);

    return res.status(204).send();
  }
}
