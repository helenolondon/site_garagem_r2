import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vitrine-antes-depois',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vitrine-antes-depois.component.html',
  styleUrls: ['./vitrine-antes-depois.component.css']
})
export class VitrineAntesDepoisComponent {
  currentIndex = 0;

  services = [
    {
      image: 'assets/antes-depois-yaris-zr53.jpeg',
      title: 'Vitrificação',
      description: 'Polimento técnico e aplicação de vitrificador'
    },
    {
      image: 'assets/antes-depis-farol-com-fundo.png',
      title: 'Restauração Farois',
      description: 'Farois restaurados'
    },
    {
      image: 'assets/antes-depois-micropintura-city.jpg',
      title: 'Micro Pintura',
      description: 'Correção parcial de danos na pintura'
    },
    {
      image: 'assets/antes-depois-arranhao-parachoque-city.jpeg',
      title: 'Polimento',
      description: 'Polimento profissional com perfeita correspondência de cor'
    },
    {
      image: 'assets/antes-depois-caixa-roda-fox.jpeg',
      title: 'Limpeza profunda das caixas de rodas',
      description: 'Remoção de sujeira e proteção'
    },
    {
      image: 'assets/antes-depois-retoque-ford-ka.jpg',
      title: 'Retoque em Ford Ka',
      description: 'Restauração de áreas específicas com acabamento invisível'
    }
  ];

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.services.length;
  }

  prev(): void {
    this.currentIndex = (this.currentIndex - 1 + this.services.length) % this.services.length;
  }

  goTo(index: number): void {
    this.currentIndex = index;
  }
}
