import { Component, OnInit, Input } from "@angular/core";
import { IStatus, ITodo } from "../../structures/todos";
import { TodoService } from "../../services/todos.services";
import { animate, state, style, transition, trigger } from "@angular/animations";

@Component({
    selector: 'todo-creator',
    templateUrl: 'todos.creator.component.html',
    animations: [
        trigger('openClose', [
            state('collapsed, void', style({ height: '0px' })),
            state('expanded', style({ height: '*' })),
            transition('collapsed <=> expanded', [animate(300, style({ height: '*' })),
            animate(300)])
        ])
    ]
})
export class TodosCreatorComponent implements OnInit {
    @Input() id!: string;
    public formState: string = 'collapsed';
    public todo: ITodo = { content: '', status: IStatus.Created };

    constructor(private todos: TodoService) { }

    ngOnInit(): void {
    }

    save() {
        this.todos.add(this.id, this.todo).then(() => {
            this.todo = { content: '', status: IStatus.Created };
        });
    }

    toggleForm() {
        this.formState = (this.formState === 'collapsed') ? 'expanded' : 'collapsed';
    }

    label() {
        return (this.formState === 'collapsed') ? 'Agregar nuevo pendiente' : 'Ocultar formulario';
    }

    icon() {
        return (this.formState === 'collapsed') ? 'fa-plus' : 'fa-caret-up';
    }
}
