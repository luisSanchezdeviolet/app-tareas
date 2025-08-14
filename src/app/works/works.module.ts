import { NgModule } from "@angular/core";
import { WorkComponent } from "./work/work.component";
import { WorksComponent } from "./works.component";
import { NewWorkComponent } from "./new-work/new-work.component";
import { SharedModule } from "../shared/card.module";
import { CommonModule, DatePipe } from "@angular/common";
import { FormsModule } from "@angular/forms";


@NgModule({
    declarations: [WorksComponent, WorkComponent, NewWorkComponent],
    exports: [WorksComponent],
    imports: [CommonModule,SharedModule, FormsModule]
})
export class WorksModule {

}