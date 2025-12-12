import { Component, OnInit } from '@angular/core';
import { RickmortyService } from '../../core/services/rickmorty.service';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.component.html',
  styleUrls: ['./characters.component.css']
})
export class CharactersComponent implements OnInit {

  characters: any[] = [];

  constructor(private api: RickmortyService) {}

  ngOnInit(): void {
    this.api.getCharacters().subscribe((data) => {
      this.characters = data.results;
    });
  }
}