import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonService } from '../common.service';
import { FormBuilder, Validators, FormGroup, FormControl, FormArray } from '@angular/forms';
import { DatePipe } from '@angular/common'

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})

export class ProjectComponent implements OnInit {
  ProjectId : number = 0
  Project : any
  ExpensesTypeList : any[] = []
  StatusList : any[] = []

  constructor(private commonService: CommonService, private router: Router, 
  private route : ActivatedRoute, private formBuilder: FormBuilder, private datepipe: DatePipe) { }

  ngOnInit(): void { 
    this.route.queryParams
      .subscribe(params => {
        this.ProjectId = params['ProjectId'];
      });
    this.GetExpensesTypeList(); 
    this.GetStatusList();
    this.getProject(this.ProjectId);
  }

  async getProject(ProjectId : number)
  {
    if(ProjectId > 0)
    {
      await this.commonService.GetProject(ProjectId).subscribe(data => {
        this.Project = data; 
        this.Project.project.statusID = this.StatusList[this.StatusList.findIndex((x: any) => x.status === this.Project.project.status)].statusID;         
        this.Project.project.startDate = this.datepipe.transform(this.Project.project.startDate, 'yyyy-MM-dd');
        this.Project.project.endDate = this.datepipe.transform(this.Project.project.endDate, 'yyyy-MM-dd');

        for (let i = 0; i < this.Project.expensesList.length; i++) {
          this.Project.expensesList[i].expensesDateTime = this.datepipe.transform(this.Project.expensesList[i].expensesDateTime, 'yyyy-MM-dd');
          this.Project.expensesList[i].expensesTypeID = this.ExpensesTypeList[this.ExpensesTypeList.findIndex((x: any) => x.expensesType === this.Project.expensesList[i].expensesType)].expensesTypeID;
        }
      });
    }
    else
    {
      this.Project = {"project":{"projectID": 0,"projectName": "","budget": 0,"status": "", "statusID":0,"startDate": null,"endDate": null},"expensesList": []};
    }
  }

  async GetStatusList()
  {
    await this.commonService.GetStatusList().subscribe(data => {
      this.StatusList = data;
    });
  }

  async GetExpensesTypeList()
  {
    await this.commonService.GetExpensesTypeList().subscribe(data => {
      this.ExpensesTypeList = data;          
    });
  }

  async delete(expensesIndex : number){
    this.Project.expensesList.splice(expensesIndex, 1);
  }

  add() {   
    this.Project.expensesList.push({"expensesID": 0, "expensesDateTime": "",
            "expensesType": "", "expensesTypeID":0, "expenses": "", "cost": 0
        });  
  }

  async onSubmit() {
    if(this.Project.project.startDate  == null)
       this.Project.project.startDate = '1900-01-01T00:00:00.000';
    else
      this.Project.project.startDate = this.datepipe.transform(this.Project.project.startDate, 'yyyy-MM-ddT00:00:00.000');
    if(this.Project.project.endDate  == null)
       this.Project.project.endDate = '1900-01-01T00:00:00.000';
    else
      this.Project.project.endDate = this.datepipe.transform(this.Project.project.endDate, 'yyyy-MM-ddT00:00:00.000');
    delete this.Project.project.status;

    for (let i = 0; i < this.Project.expensesList.length; i++) {
      delete this.Project.expensesList[i].expensesDateTime;
      delete this.Project.expensesList[i].expensesType;
    }
    console.log(this.Project);
    this.commonService.SaveProject(JSON.stringify(this.Project)).subscribe(data => {this.router.navigate(['/Projects']);});
  }

  Logout(){
    localStorage.removeItem('CustomerId');
    localStorage.removeItem('basicAuth');
    this.router.navigate(['/']);
  }
}