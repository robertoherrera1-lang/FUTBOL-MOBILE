import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { action } from '@nativescript/core';
import { Toast } from 'nativescript-toast';
import { FootballService } from '../../services/football.service';
import { Player } from '../../models/player.model';

@Component({ selector: 'ns-players', templateUrl: './players.component.html' })
export class PlayersComponent {
  searchText = '';
  email = '';
  players: Player[];
  refreshing = false;

  constructor(public football: FootballService, private router: RouterExtensions) {
    this.players = [...football.getPlayers()];
  }

  get filteredPlayers(): Player[] {
    const query = this.searchText.trim().toLocaleLowerCase();
    if (!query) return this.players;
    return this.players.filter(player =>
      player.name.toLocaleLowerCase().includes(query) ||
      player.club.toLocaleLowerCase().includes(query) ||
      player.position.toLocaleLowerCase().includes(query)
    );
  }

  openPlayer(player: Player): void {
    this.router.navigate(['/player', player.id]);
  }

  async changePosition(player: Player): Promise<void> {
    const selected = await action({
      title: 'Cambiar posición',
      message: `Selecciona la posición de ${player.name}`,
      cancelButtonText: 'Cancelar',
      actions: ['Delantero', 'Mediocampista', 'Defensa', 'Portero']
    });
    if (selected && selected !== 'Cancelar' && selected !== 'Cancel') {
      player.position = String(selected);
      Toast.makeText(`${player.name}: ${player.position}`).show();
    }
  }

  onPullToRefresh(args: any): void {
    const pullView = args.object;
    if (this.refreshing) {
      pullView.refreshing = false;
      return;
    }
    this.refreshing = true;
    setTimeout(() => {
      const added = this.football.addDemoPlayer();
      this.players = [...this.football.getPlayers()];
      this.refreshing = false;
      pullView.refreshing = false;
      Toast.makeText(`Nuevo jugador: ${added.name}`).show();
    }, 650);
  }

  toggleFavorite(player: Player): void {
    this.football.toggleFavorite(player);
    Toast.makeText(player.favorite ? 'Agregado a favoritos' : 'Quitado de favoritos').show();
  }

  onDoubleTap(player: Player, event: any): void {
    this.football.toggleFavorite(player);
    this.animateFavorite(event?.object);
    Toast.makeText(player.favorite ? 'Agregado a favoritos' : 'Quitado de favoritos').show();
  }

  private animateFavorite(view: any): void {
    if (!view || typeof view.animate !== 'function') return;
    view.animate({ rotate: 360, duration: 350 })
      .then(() => view.animate({ rotate: 0, duration: 1 }))
      .catch(() => undefined);
  }

  sendSearch(): void {
    const value = this.email.trim();
    if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      Toast.makeText('Revisa el formato del correo').show();
      return;
    }
    Toast.makeText(value ? 'Correo válido' : 'Formulario listo').show();
  }
}
