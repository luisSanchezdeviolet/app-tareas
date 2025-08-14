import { NgModule } from "@angular/core";
import { LOCALE_ID } from '@angular/core';
import { BrowserModule } from "@angular/platform-browser";
import { AppComponent } from "./app.component";
import { HeaderComponent } from "./header/header.component";
import { UserComponent } from "./user/user.component";
import { FormsModule } from "@angular/forms";
import { SharedModule } from "./shared/card.module";
import { WorksModule } from "./works/works.module";

@NgModule({
    declarations: [AppComponent, HeaderComponent, UserComponent],
    bootstrap: [AppComponent],
    imports: [BrowserModule, SharedModule, WorksModule ],
    providers: [{provide: LOCALE_ID, useValue: 'es'}]
})
export class AppModule {

}