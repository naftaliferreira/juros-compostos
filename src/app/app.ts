import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'juros-compostos';

  capital: number | null = null;
  taxa: number | null = null;
  tempo: number | null = null;

  montanteFinal: number | null = null;
  juros: number | null = null;

  calcularJuros(): void {
    if (this.capital && this.taxa && this.tempo) {
      const taxaDecimal = this.taxa / 100;
      
      const montante = this.capital * Math.pow((1 + taxaDecimal), this.tempo);
      const jurosCalculados = montante - this.capital;

      this.montanteFinal = montante;
      this.juros = jurosCalculados;
    }
  }
}