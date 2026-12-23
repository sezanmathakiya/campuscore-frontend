import { useState } from 'react'
import type { FormEvent } from 'react'
import { apiClient } from '@/api/client'
import { getApiErrorMessage } from '@/api/errors'
import { useAuth } from '@/hooks/use-auth'
import { useQueryClient } from '@tanstack/react-query'
type Field = {name:string;kind:string}
type Operation = {label:string;path:string;method:string;fields:Field[];key:string;roles:string}
const modules: Record<string,Operation[]> = {
  "attendance": [
    {
      "label": "Attendance report",
      "path": "/attendance/report",
      "method": "GET",
      "fields": [
        {
          "name": "class_id",
          "kind": "?text"
        },
        {
          "name": "month",
          "kind": "?month"
        },
        {
          "name": "threshold",
          "kind": "?number"
        }
      ],
      "key": "subjects",
      "roles": "afs"
    },
    {
      "label": "Record attendance",
      "path": "/attendance/lectures/{lecture_id}",
      "method": "POST",
      "fields": [
        {
          "name": "records",
          "kind": "records"
        }
      ],
      "key": "items",
      "roles": "af"
    }
  ],
  "timetable": [
    {
      "label": "Weekly lectures",
      "path": "/timetable/lectures",
      "method": "GET",
      "fields": [
        {
          "name": "from",
          "kind": "datetime"
        },
        {
          "name": "to",
          "kind": "datetime"
        }
      ],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Classrooms",
      "path": "/timetable/classrooms",
      "method": "GET",
      "fields": [],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Create classroom",
      "path": "/timetable/classrooms",
      "method": "POST",
      "fields": [
        {
          "name": "code",
          "kind": "text"
        },
        {
          "name": "capacity",
          "kind": "number"
        }
      ],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Schedule lecture",
      "path": "/timetable/lectures",
      "method": "POST",
      "fields": [
        {
          "name": "class_id",
          "kind": "text"
        },
        {
          "name": "classroom_id",
          "kind": "text"
        },
        {
          "name": "starts_at",
          "kind": "datetime"
        },
        {
          "name": "ends_at",
          "kind": "datetime"
        }
      ],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Reschedule lecture",
      "path": "/timetable/lectures/{id}",
      "method": "PATCH",
      "fields": [
        {
          "name": "classroom_id",
          "kind": "text"
        },
        {
          "name": "starts_at",
          "kind": "datetime"
        },
        {
          "name": "ends_at",
          "kind": "datetime"
        }
      ],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Cancel lecture",
      "path": "/timetable/lectures/{id}",
      "method": "DELETE",
      "fields": [],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Recurring lectures",
      "path": "/timetable/lectures/recurring",
      "method": "POST",
      "fields": [
        {
          "name": "class_id",
          "kind": "text"
        },
        {
          "name": "classroom_id",
          "kind": "text"
        },
        {
          "name": "start_date",
          "kind": "date"
        },
        {
          "name": "end_date",
          "kind": "date"
        },
        {
          "name": "weekdays",
          "kind": "weekdays"
        },
        {
          "name": "start_time",
          "kind": "time"
        },
        {
          "name": "end_time",
          "kind": "time"
        }
      ],
      "key": "items",
      "roles": "a"
    }
  ],
  "assignments": [
    {
      "label": "Class assignments",
      "path": "/assignments/class/{class_id}",
      "method": "GET",
      "fields": [],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Create assignment",
      "path": "/assignments",
      "method": "POST",
      "fields": [
        {
          "name": "class_id",
          "kind": "text"
        },
        {
          "name": "title",
          "kind": "text"
        },
        {
          "name": "description",
          "kind": "area"
        },
        {
          "name": "due_at",
          "kind": "datetime"
        },
        {
          "name": "max_marks",
          "kind": "number"
        }
      ],
      "key": "items",
      "roles": "af"
    },
    {
      "label": "Submit assignment",
      "path": "/assignments/{id}/submissions",
      "method": "POST",
      "fields": [
        {
          "name": "answer",
          "kind": "?area"
        },
        {
          "name": "file_id",
          "kind": "?text"
        }
      ],
      "key": "items",
      "roles": "s"
    },
    {
      "label": "Submissions",
      "path": "/assignments/{id}/submissions",
      "method": "GET",
      "fields": [],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Grade submission",
      "path": "/assignments/submissions/{id}/grade",
      "method": "PATCH",
      "fields": [
        {
          "name": "marks",
          "kind": "number"
        },
        {
          "name": "feedback",
          "kind": "area"
        }
      ],
      "key": "items",
      "roles": "af"
    },
    {
      "label": "Edit assignment",
      "path": "/assignments/{id}/edit",
      "method": "PATCH",
      "fields": [{"name":"title","kind":"?text"},{"name":"description","kind":"?area"},{"name":"due_at","kind":"?datetime"},{"name":"max_marks","kind":"?number"}],
      "key": "items",
      "roles": "af"
    },
    {
      "label": "Assignment lifecycle",
      "path": "/assignments/{id}/lifecycle",
      "method": "PATCH",
      "fields": [{"name":"action","kind":"archive|restore|delete"}],
      "key": "items",
      "roles": "af"
    },
    {
      "label": "Download submission",
      "path": "/assignments/submissions/{id}/download",
      "method": "GET",
      "fields": [],
      "key": "url",
      "roles": "afs"
    }
  ],
  "materials": [
    {
      "label": "Class materials",
      "path": "/assignments/materials/class/{class_id}",
      "method": "GET",
      "fields": [],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Add material",
      "path": "/assignments/materials",
      "method": "POST",
      "fields": [
        {
          "name": "class_id",
          "kind": "text"
        },
        {
          "name": "title",
          "kind": "text"
        },
        {
          "name": "file_id",
          "kind": "text"
        }
      ],
      "key": "items",
      "roles": "af"
    },
    {
      "label": "Delete material",
      "path": "/assignments/materials/{id}",
      "method": "DELETE",
      "fields": [],
      "key": "items",
      "roles": "af"
    },
    {
      "label": "Download material",
      "path": "/assignments/materials/{id}/download",
      "method": "GET",
      "fields": [],
      "key": "url",
      "roles": "afs"
    }
  ],
  "exams": [
    {
      "label": "Exam schedule",
      "path": "/exams",
      "method": "GET",
      "fields": [],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Create exam",
      "path": "/exams",
      "method": "POST",
      "fields": [
        {
          "name": "class_id",
          "kind": "text"
        },
        {
          "name": "title",
          "kind": "text"
        },
        {
          "name": "kind",
          "kind": "internal|semester"
        },
        {
          "name": "starts_at",
          "kind": "datetime"
        },
        {
          "name": "ends_at",
          "kind": "datetime"
        },
        {
          "name": "max_marks",
          "kind": "number"
        },
        {
          "name": "pass_marks",
          "kind": "number"
        }
      ],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Enter marks",
      "path": "/exams/{id}/marks",
      "method": "PUT",
      "fields": [
        {
          "name": "student_id",
          "kind": "text"
        },
        {
          "name": "marks",
          "kind": "number"
        },
        {
          "name": "absent",
          "kind": "bool"
        }
      ],
      "key": "items",
      "roles": "af"
    }
  ],
  "results": [
    {
      "label": "Exam results",
      "path": "/exams/{id}/results",
      "method": "GET",
      "fields": [],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Publish results",
      "path": "/exams/{id}/publish",
      "method": "POST",
      "fields": [],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Correct marks",
      "path": "/exams/{id}/correction",
      "method": "PATCH",
      "fields": [
        {
          "name": "student_id",
          "kind": "text"
        },
        {
          "name": "marks",
          "kind": "number"
        },
        {
          "name": "absent",
          "kind": "bool"
        },
        {
          "name": "reason",
          "kind": "area"
        }
      ],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Correction history",
      "path": "/exams/{id}/corrections",
      "method": "GET",
      "fields": [
        {
          "name": "page",
          "kind": "?number"
        },
        {
          "name": "limit",
          "kind": "?number"
        }
      ],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Semester marksheet",
      "path": "/exams/marksheet/{studentId}",
      "method": "GET",
      "fields": [
        {
          "name": "semester_id",
          "kind": "text"
        },
        {
          "name": "kind",
          "kind": "internal|semester"
        }
      ],
      "key": "summary",
      "roles": "afs"
    }
  ],
  "requests": [
    {
      "label": "Requests",
      "path": "/requests",
      "method": "GET",
      "fields": [
        {
          "name": "status",
          "kind": "?pending|approved|rejected|cancelled"
        },
        {
          "name": "kind",
          "kind": "?leave|medical_leave|bonafide|certificate"
        },
        {
          "name": "page",
          "kind": "?number"
        },
        {
          "name": "limit",
          "kind": "?number"
        }
      ],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Apply for request",
      "path": "/requests",
      "method": "POST",
      "fields": [
        {
          "name": "kind",
          "kind": "leave|medical_leave|bonafide|certificate"
        },
        {
          "name": "reason",
          "kind": "area"
        },
        {
          "name": "from_date",
          "kind": "?date"
        },
        {
          "name": "to_date",
          "kind": "?date"
        },
        {
          "name": "file_id",
          "kind": "?text"
        }
      ],
      "key": "items",
      "roles": "fs"
    },
    {
      "label": "Review request",
      "path": "/requests/{id}/decision",
      "method": "PATCH",
      "fields": [
        {
          "name": "status",
          "kind": "approved|rejected"
        },
        {
          "name": "remarks",
          "kind": "area"
        }
      ],
      "key": "items",
      "roles": "a"
    },
    {
      "label": "Cancel request",
      "path": "/requests/{id}/cancel",
      "method": "PATCH",
      "fields": [],
      "key": "items",
      "roles": "fs"
    },
    {
      "label": "Download attachment",
      "path": "/requests/{id}/download",
      "method": "GET",
      "fields": [],
      "key": "url",
      "roles": "afs"
    }
  ],
  "notifications": [
    {
      "label": "Inbox",
      "path": "/notifications",
      "method": "GET",
      "fields": [
        {
          "name": "unread",
          "kind": "?true|false"
        },
        {
          "name": "page",
          "kind": "?number"
        },
        {
          "name": "limit",
          "kind": "?number"
        }
      ],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Mark as read",
      "path": "/notifications/{id}/read",
      "method": "PATCH",
      "fields": [],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Publish notice",
      "path": "/notifications/notices",
      "method": "POST",
      "fields": [
        {
          "name": "title",
          "kind": "text"
        },
        {
          "name": "body",
          "kind": "area"
        },
        {
          "name": "role",
          "kind": "?student|faculty|admin"
        },
        {
          "name": "division_id",
          "kind": "?text"
        },
        {
          "name": "department_id",
          "kind": "?text"
        }
      ],
      "key": "items",
      "roles": "a"
    }
  ],
  "planner": [
    {
      "label": "Personal subjects",
      "path": "/subjects",
      "method": "GET",
      "fields": [],
      "key": "subjects",
      "roles": "s"
    },
    {
      "label": "Add subject",
      "path": "/subjects",
      "method": "POST",
      "fields": [
        {
          "name": "name",
          "kind": "text"
        },
        {
          "name": "description",
          "kind": "?area"
        }
      ],
      "key": "items",
      "roles": "s"
    },
    {
      "label": "Edit subject",
      "path": "/subjects/{id}",
      "method": "PATCH",
      "fields": [
        {
          "name": "name",
          "kind": "?text"
        },
        {
          "name": "description",
          "kind": "?area"
        }
      ],
      "key": "items",
      "roles": "s"
    },
    {
      "label": "Delete subject",
      "path": "/subjects/{id}",
      "method": "DELETE",
      "fields": [],
      "key": "items",
      "roles": "s"
    },
    {
      "label": "Tasks",
      "path": "/tasks",
      "method": "GET",
      "fields": [
        {
          "name": "subject_id",
          "kind": "?text"
        },
        {
          "name": "status",
          "kind": "?pending|in-progress|completed"
        },
        {
          "name": "priority",
          "kind": "?low|medium|high"
        },
        {
          "name": "search",
          "kind": "?text"
        },
        {
          "name": "page",
          "kind": "?number"
        },
        {
          "name": "limit",
          "kind": "?number"
        }
      ],
      "key": "tasks",
      "roles": "s"
    },
    {
      "label": "Add task",
      "path": "/tasks",
      "method": "POST",
      "fields": [
        {
          "name": "subject_id",
          "kind": "text"
        },
        {
          "name": "title",
          "kind": "text"
        },
        {
          "name": "description",
          "kind": "?area"
        },
        {
          "name": "due_date",
          "kind": "?datetime"
        },
        {
          "name": "status",
          "kind": "pending|in-progress|completed"
        },
        {
          "name": "priority",
          "kind": "low|medium|high"
        }
      ],
      "key": "items",
      "roles": "s"
    },
    {
      "label": "Edit task",
      "path": "/tasks/{id}",
      "method": "PATCH",
      "fields": [
        {
          "name": "title",
          "kind": "?text"
        },
        {
          "name": "description",
          "kind": "?area"
        },
        {
          "name": "due_date",
          "kind": "?datetime"
        },
        {
          "name": "status",
          "kind": "?pending|in-progress|completed"
        },
        {
          "name": "priority",
          "kind": "?low|medium|high"
        }
      ],
      "key": "items",
      "roles": "s"
    },
    {
      "label": "Delete task",
      "path": "/tasks/{id}",
      "method": "DELETE",
      "fields": [],
      "key": "items",
      "roles": "s"
    },
    {
      "label": "Progress",
      "path": "/dashboard",
      "method": "GET",
      "fields": [],
      "key": "summary",
      "roles": "s"
    },
    {
      "label": "Attach file",
      "path": "/tasks/{id}/files",
      "method": "POST",
      "fields": [
        {
          "name": "file_id",
          "kind": "text"
        }
      ],
      "key": "items",
      "roles": "s"
    },
    {
      "label": "Task files",
      "path": "/tasks/{id}/files",
      "method": "GET",
      "fields": [],
      "key": "files",
      "roles": "s"
    },
    {
      "label": "Detach file",
      "path": "/tasks/{id}/files/{fileId}",
      "method": "DELETE",
      "fields": [],
      "key": "items",
      "roles": "s"
    }
  ],
  "files": [
    {
      "label": "My files",
      "path": "/files",
      "method": "GET",
      "fields": [
        {
          "name": "page",
          "kind": "?number"
        },
        {
          "name": "limit",
          "kind": "?number"
        }
      ],
      "key": "files",
      "roles": "afs"
    },
    {
      "label": "Upload file",
      "path": "/files",
      "method": "POST",
      "fields": [
        {
          "name": "file",
          "kind": "file"
        }
      ],
      "key": "items",
      "roles": "afs"
    },
    {
      "label": "Download file",
      "path": "/files/{id}/download",
      "method": "GET",
      "fields": [],
      "key": "url",
      "roles": "afs"
    },
    {
      "label": "Delete file",
      "path": "/files/{id}",
      "method": "DELETE",
      "fields": [],
      "key": "items",
      "roles": "afs"
    }
  ]
}
const input='w-full rounded-lg border border-input bg-background px-3 py-2'
const panel='rounded-xl border border-border bg-card p-5 space-y-4'
function FieldInput({field}:{field:Field}) {
 const optional=field.kind.startsWith('?'); const kind=field.kind.replace(/^\?/, ''); const name=field.name;
 return <label className="block space-y-1"><span className="capitalize">{name.replaceAll('_',' ')}{optional?' (optional)':''}</span>{kind.includes('|')?<select name={name} className={input} required={!optional}><option value="">Select</option>{kind.split('|').map(v=><option key={v}>{v}</option>)}</select>:kind==='bool'?<select name={name} className={input}><option value="false">No</option><option value="true">Yes</option></select>:['area','records'].includes(kind)?<textarea name={name} className={input} required={!optional} rows={4} placeholder={kind==='records'?'One student UUID,true or UUID,false per line':undefined}/>:<input name={name} className={input} required={!optional} type={kind==='datetime'?'datetime-local':kind==='weekdays'?'text':kind} placeholder={kind==='weekdays'?'1,2,3,4,5':undefined} min={kind==='number'?0:undefined} step={name==='threshold'?'any':kind==='number'?1:undefined} accept={kind==='file'?'.pdf,.png,.jpg,.jpeg,.docx,.pptx,.txt':undefined}/>}</label>
}
function valueText(v:unknown):string { if(v===null||v===undefined)return '—'; if(typeof v==='object')return JSON.stringify(v); return String(v) }
function Result({data,kind}:{data:unknown;kind:string}) {
 if(!data||typeof data!=='object')return null;
 const record=data as Record<string,unknown>;
 if(kind==='url'){const url=record.url;return typeof url==='string'&&/^https:\/\//i.test(url)?<a className="underline text-primary" href={url} target="_blank" rel="noreferrer">Open secure download (expires in 5 minutes)</a>:<p>Download URL unavailable.</p>}
 const rows=record[kind];
 const meta=Object.entries(record).filter(([k])=>k!==kind&&k!=='success'&&k!=='url');
 if(Array.isArray(rows)){const objects=rows.filter((r):r is Record<string,unknown>=>!!r&&typeof r==='object');const columns=Array.from(new Set(objects.flatMap(r=>Object.keys(r))));return <div className="space-y-3">{meta.map(([k,v])=><p key={k} className="break-all text-sm">{k}: {valueText(v)}</p>)}{!objects.length?<p>No records found.</p>:<div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{columns.map(c=><th className="p-2" key={c}>{c.replaceAll('_',' ')}</th>)}</tr></thead><tbody>{objects.map((r,i)=><tr className="border-t border-border" key={String(r.id??i)}>{columns.map(c=><td className="p-2 max-w-72 break-all" key={c}>{valueText(r[c])}</td>)}</tr>)}</tbody></table></div>}</div>}
 return <dl className="space-y-2">{Object.entries(record).filter(([k])=>k!=='success').map(([k,v])=><div key={k} className="break-all"><dt className="font-medium">{k.replaceAll('_',' ')}</dt><dd>{valueText(v)}</dd></div>)}</dl>
}
function OperationForm({op}:{op:Operation}) {
 const [busy,setBusy]=useState(false);const [error,setError]=useState('');const [result,setResult]=useState<unknown>(null);const [success,setSuccess]=useState(false);const qc=useQueryClient();
 const pathFields=Array.from(op.path.matchAll(/\{(\w+)\}/g),m=>({name:m[1],kind:'text'}));
 async function run(e:FormEvent<HTMLFormElement>){e.preventDefault();if(busy)return;const form=new FormData(e.currentTarget);setError('');setResult(null);setSuccess(false);setBusy(true);
 try {let path=op.path;for(const f of pathFields){const id=String(form.get(f.name)).trim();if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))throw new Error('Enter a valid UUID for '+f.name);path=path.replace('{'+f.name+'}',encodeURIComponent(id))}
 const body:Record<string,unknown>={};let upload:FormData|undefined;
 for(const f of op.fields){const raw=form.get(f.name);const kind=f.kind.replace(/^\?/,'');if(kind==='file'){if(!(raw instanceof File)||!raw.size||raw.size>10*1024*1024)throw new Error('Select a file up to 10 MiB');upload=new FormData();upload.append('file',raw);continue}const v=String(raw??'').trim();if(!v&&f.kind.startsWith('?'))continue;body[f.name]=kind==='number'?Number(v):kind==='bool'?v==='true':kind==='datetime'?new Date(v+':00+05:30').toISOString():kind==='weekdays'?v.split(',').map(Number):kind==='records'?v.split(/\r?\n/).filter(Boolean).map(line=>{const [student_id,present]=line.split(',').map(x=>x.trim());if(!student_id||!['true','false'].includes(present))throw new Error('Use student UUID,true or UUID,false');return {student_id,present:present==='true'}}):v}
 if(op.method!=='GET'&&!window.confirm(op.label==='Assignment lifecycle'&&body.action==='delete'?'Permanently delete this unused archived assignment? This cannot be undone.':op.label+'? This changes server data.'))return;
 const response=await apiClient.request({url:path,method:op.method,...(op.method==='GET'?{params:body}:{data:upload??body})});setResult(response.data);setSuccess(true);if(op.method!=='GET')void qc.invalidateQueries();
 }catch(err){setError(err instanceof Error&&!('isAxiosError' in err)?err.message:getApiErrorMessage(err))}finally{setBusy(false)}}
 return <form onSubmit={run} className={panel}><h2 className="font-semibold">{op.label}</h2><p className="text-sm text-muted-foreground">Dates and times are interpreted in IST. Copy record IDs from the relevant list.</p><div className="grid gap-3 md:grid-cols-2">{[...pathFields,...op.fields].map(f=><FieldInput key={f.name} field={f}/>)}</div><button disabled={busy} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground disabled:opacity-50">{busy?'Working…':op.method==='GET'?'Load records':op.label}</button>{error&&<p role="alert" className="text-destructive">{error}</p>}{success&&<p role="status">Request completed successfully.</p>}<Result data={result} kind={op.key}/></form>
}
export default function RemainingModule({path}:{path:string}) {
 const {role}=useAuth();const operations=(modules[path]??[]).filter(o=>role&&o.roles.includes(role[0]));const [selected,setSelected]=useState(0);const op=operations[selected];
 return <section className="space-y-4"><h1 className="text-2xl font-semibold capitalize">{path}</h1>{path==='files'&&<p className="rounded-lg border border-border p-3">Storage operations use the configured Supabase bucket. Use isolated test storage before uploading or deleting files.</p>}<div className="flex flex-wrap gap-2">{operations.map((o,i)=><button key={o.label} className={`rounded-lg border border-border px-3 py-2 ${selected===i?'bg-primary text-primary-foreground':'bg-card'}`} onClick={()=>setSelected(i)}>{o.label}</button>)}</div>{op&&<OperationForm key={op.label} op={op}/>}</section>
}
