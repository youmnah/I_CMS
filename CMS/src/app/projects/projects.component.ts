import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginComponent } from '../login/login.component';
import { CommonService } from '../common.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})

export class ProjectsComponent implements OnInit {
   
  Projects : any[] = [];

  constructor(private commonService: CommonService, private router: Router) {}

  ngOnInit(): void { 
    var promises = [this.getProjectsList()];
    Promise.all(promises).then(response => {});
  }

  async getProjectsList()
  {
    await this.commonService.GetProjects().subscribe(data => {
      this.Projects = data;
    });
  }

  async delete(ProjectId: number, ProjectIndex : number){
    await this.commonService.DeleteProject(ProjectId).subscribe(data => {
      this.Projects.splice(ProjectIndex, 1);
    });
  }

  edit(ProjectId: number){
    this.router.navigate(['/Project'], { queryParams: { ProjectId: ProjectId } });
  }

  add() {   
      this.router.navigate(['/Project']);  
  }

  Logout(){
    localStorage.removeItem('CustomerId');
    localStorage.removeItem('basicAuth');
    this.router.navigate(['/']);
  }
}