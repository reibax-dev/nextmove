# DIAGRAMA ER

El modelo define `User`, `Token` y `Project`; dentro de `Project` se guardan `Task` y `Note` como subdocumentos, además de referencias a usuarios. Incluiré tanto esas composiciones como los campos `ref` declarados, y señalaré el error de exportación que encontré en `project.model.js`.

```mermaid
erDiagram
    USER {
        ObjectId _id PK
        string username UK
        string email UK
        string password
        boolean confirmed
        Date createdAt
        Date updatedAt
    }

    TOKEN {
        ObjectId _id PK
        string token UK
        ObjectId user FK
        Date createdAt
        Date updatedAt
    }

    PROJECT {
        ObjectId _id PK
        string name
        string client
        string description
        ObjectId manager FK
        ObjectIdArray team
        TaskArray tasks
        Date createdAt
        Date updatedAt
    }

    TASK {
        ObjectId _id PK
        string name
        string description
        ObjectId project_id FK
        string status
        ObjectIdArray completedBy
        NoteArray notes
        Date createdAt
        Date updatedAt
    }

    NOTE {
        ObjectId _id PK
        string content
        ObjectId createdBy FK
        ObjectId task FK
        Date createdAt
        Date updatedAt
    }

    USER ||--o{ TOKEN : "Token.user"
    USER ||--o{ PROJECT : "Project.manager"
    USER }o--o{ PROJECT : "Project.team"
    PROJECT ||--o{ TASK : "Project.tasks, subdocument"
    PROJECT ||--o{ TASK : "Task.project_id ref"
    USER }o--o{ TASK : "Task.completedBy"
    TASK ||--o{ NOTE : "Task.notes, subdocument"
    USER ||--o{ NOTE : "Note.createdBy"
    TASK ||--o{ NOTE : "Note.task ref"
```

`TASK` y `NOTE` son subdocumentos embebidos en `PROJECT`; sus referencias `project_id` y `task` también están declaradas explícitamente en el esquema. Los tokens tienen un índice TTL de 600 segundos desde `createdAt`.
