import { GraduationCap, CalendarDays, Users, ChartNoAxesColumn, BookOpen, Bell, Mail, LockKeyhole, Eye, EyeOff, ArrowRight, ShieldCheck, MonitorSmartphone } from 'lucide-react'
import { useState, lazy, Suspense } from 'react'

import type { FormEvent } from 'react'
import { BrowserRouter, Navigate, NavLink, Route, Routes } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { useAuth } from '@/hooks/use-auth'
import { apiClient } from '@/api/client'
import { getApiErrorMessage } from '@/api/errors'
import { BrandLogo } from '@/components/common/brand-logo'
import { Footer } from '@/components/common/footer'
import { ThemeSwitcher } from '@/components/common/theme-switcher'
import { AppearancePage } from '@/pages/common/appearance-page'
import { authService } from '@/features/auth/auth.service'

const AdminModule = lazy(() => import('@/features/admin/admin-modules').then(m => ({default:m.AdminModule})))
const RemainingModule = lazy(() => import('@/features/erp/remaining-module'))
const remainingLinks = [['attendance','Attendance'],['timetable','Timetable'],['assignments','Assignments'],['materials','Study materials'],['exams','Examinations'],['results','Results'],['requests','Academic requests'],['notifications','Notices & notifications'],['planner','Study planner'],['files','Files']]
const adminLinks = [['students','Students'],['faculties','Faculty'],['classes','Classes'],['enrollments','Enrollments'],['accounts','Accounts'],['audit','Audit logs']]
const input = 'w-full rounded-lg border border-input bg-background px-3 py-2'
const button = 'rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground disabled:opacity-50'
const panel = 'rounded-xl border border-border bg-card p-5'
function Login() {
  const auth = useAuth()
  const [error, setError] = useState('')
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError('')
    const data = new FormData(e.currentTarget)
    try { await auth.login({email: String(data.get('email')), password: String(data.get('password'))}) }
    catch (err) { setError(getApiErrorMessage(err)) }
  }
  const [showPassword, setShowPassword] = useState(false)
  return <div className="flex min-h-dvh flex-col bg-background">
    <main className="grid flex-1 lg:grid-cols-[42%_58%]">
      <aside className="relative flex flex-col overflow-hidden bg-gradient-to-br from-[#26166f] via-[#263da0] to-[#007eaa] text-white">
        <div className="relative z-10 p-6 sm:p-10 lg:p-7">
          <div className="flex items-center justify-between gap-3"><div className="flex items-center gap-3"><GraduationCap className="size-9" aria-hidden="true"/><div><p className="text-xl font-bold tracking-tight">CampusCore</p><p className="text-sm text-blue-100">Education OS</p></div></div></div>
          <h2 className="mt-5 max-w-xl text-2xl font-bold leading-tight tracking-tight xl:text-3xl">A complete campus management ERP for modern colleges.</h2>
          <p className="mt-3 max-w-lg text-sm text-blue-100">Manage academics, people and campus operations in one integrated platform.</p>
          <div className="mt-4 hidden grid-cols-2 gap-2 sm:grid">{[[GraduationCap,'Academic management'],[CalendarDays,'Timetable & attendance'],[Users,'Students & faculty'],[ChartNoAxesColumn,'Exams & results'],[BookOpen,'Assignments & materials'],[Bell,'Notices & notifications']].map(([Icon,label])=>{const FeatureIcon=Icon as typeof GraduationCap;return <div key={String(label)} className="flex items-center gap-2 text-sm font-medium"><span className="rounded-lg bg-white/15 p-2"><FeatureIcon className="size-5" aria-hidden="true"/></span>{String(label)}</div>})}</div>
        </div>
        <img src={`${import.meta.env.BASE_URL}campus-login-v2.webp`} alt="Illustration of a modern college campus" className="mt-auto hidden h-[clamp(120px,26vh,260px)] w-full object-cover object-bottom lg:block"/>
      </aside>
      <section className="flex min-w-0 flex-col bg-background px-5 py-6 sm:px-8 lg:px-10">
        <header className="flex flex-wrap items-center justify-between gap-4"><BrandLogo/><ThemeSwitcher/></header>
        <div className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-5">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">Your academic workspace</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Welcome back.</h1>
          <p className="mt-3 text-base text-muted-foreground">Sign in with your college account to continue to CampusCore.</p>
          <form className="mt-5 space-y-3 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6" onSubmit={submit}>
            {auth.endReason && auth.endReason !== 'logout' && <p role="status" className="text-sm text-muted-foreground">Your session ended. Please sign in again.</p>}
            <label className="block space-y-2 font-medium">Email address<span className="relative block"><Mail className="pointer-events-none absolute left-3 top-3.5 size-5 text-muted-foreground" aria-hidden="true"/><input className={`${input} h-12 pl-11`} id="campus-login-email" name="email" type="email" maxLength={254} autoComplete="username" placeholder="you@college.edu" required/></span></label>
            <div><label htmlFor="campus-login-password" className="font-medium">Password</label><div className="relative mt-2"><LockKeyhole className="pointer-events-none absolute left-3 top-3.5 size-5 text-muted-foreground" aria-hidden="true"/><input id="campus-login-password" className={`${input} h-12 pl-11 pr-12`} name="password" type={showPassword?'text':'password'} autoComplete="current-password" placeholder="Enter your password" required/><button type="button" className="absolute right-1 top-1 flex size-10 items-center justify-center rounded-md text-muted-foreground hover:bg-muted" aria-label={showPassword?'Hide password':'Show password'} aria-pressed={showPassword} onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff className="size-5"/>:<Eye className="size-5"/>}</button></div></div>
            {error && <p role="alert" className="rounded-lg border border-destructive/30 p-3 text-sm text-destructive">{error}</p>}
            <button className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#3521a1] to-[#007caa] font-semibold text-white disabled:opacity-50" disabled={auth.isAuthenticating}>{auth.isAuthenticating?'Signing in…':'Sign in'}<ArrowRight className="size-5" aria-hidden="true"/></button>
            <p className="text-center text-xs text-muted-foreground">Need an account? Contact your college administrator.</p>
          </form>
          <div className="mt-4 flex flex-wrap justify-center gap-5 text-xs text-muted-foreground"><span className="flex items-center gap-2"><ShieldCheck className="size-5 text-primary"/>Role-based access</span><span className="flex items-center gap-2"><MonitorSmartphone className="size-5 text-primary"/>Desktop & mobile</span></div>
        </div>
      </section>
    </main><footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 bg-[#0f172a] px-5 py-3 text-xs text-slate-200"><span className="font-semibold">CampusCore · Education OS</span><span>Designed &amp; Developed by <strong className="text-cyan-300">Sezan Mathakiya</strong></span><a href="mailto:sezanmathakiya70@gmail.com" className="hover:underline">sezanmathakiya70@gmail.com</a><a href="tel:+916351268815" className="hover:underline">+91 63512 68815</a><span>© {2026} CampusCore</span></footer>
  </div>
}
const dashboardSchema = z.object({success:z.literal(true), classCount:z.number(), attendance:z.object({present:z.number(),total:z.number(),percentage:z.number().nullable()}), unread:z.number(), pendingRequests:z.number(), assignments:z.number(), performance:z.object({graded:z.number(),passed:z.number(),failed:z.number()}), students:z.number().optional(), faculty:z.number().optional(), departments:z.number().optional(), courses:z.number().optional(), pendingGrading:z.number().optional(), pendingAssignments:z.number().optional(), personalTasks:z.number().optional(), today:z.array(z.object({id:z.string(),starts_at:z.string(),ends_at:z.string()}))})
function Dashboard() {
  const {user}=useAuth()
  const q=useQuery({queryKey:['dashboard',user?.id],queryFn:async({signal})=>dashboardSchema.parse((await apiClient.get(`/erp-dashboard/${user?.role}`,{signal})).data)})
  if(q.isPending)return <p role="status">Loading dashboard…</p>
  if(q.isError)return <p role="alert">{getApiErrorMessage(q.error)} <button onClick={()=>void q.refetch()}>Retry</button></p>
  const d=q.data
  const metrics=[['Classes',d.classCount],['Attendance',d.attendance.percentage===null?'No records':`${d.attendance.percentage}%`],['Assignments',d.assignments],['Unread notifications',d.unread],['Pending requests',d.pendingRequests],['Students',d.students],['Faculty',d.faculty],['Departments',d.departments],['Courses',d.courses],['Pending grading',d.pendingGrading],['Pending assignments',d.pendingAssignments],['Personal tasks',d.personalTasks],['Passed results',d.performance.passed]]
  return <section className="space-y-5"><h1 className="text-2xl font-semibold">Welcome, {user?.username}</h1><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.filter(([,v])=>v!==undefined).map(([label,v])=><div className={panel} key={label}><p className="text-muted-foreground">{label}</p><p className="mt-2 text-2xl font-semibold">{v}</p></div>)}</div><div className={panel}><h2 className="font-semibold">Today's lectures (IST)</h2>{d.today.length===0?<p>No lectures scheduled.</p>:d.today.map(l=><p key={l.id}>{new Date(l.starts_at).toLocaleString('en-IN',{timeZone:'Asia/Kolkata'})} – {new Date(l.ends_at).toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata'})}</p>)}</div></section>
}
const catalogs=[{path:'departments',label:'Departments',parents:[]},{path:'courses',label:'Courses',parents:[['department_id','departments']]},{path:'academic-years',label:'Academic years',parents:[]},{path:'semesters',label:'Semesters',parents:[['course_id','courses'],['year_id','academic-years']]},{path:'divisions',label:'Divisions',parents:[['semester_id','semesters']]},{path:'academic-subjects',label:'Academic subjects',parents:[['semester_id','semesters']]}]
const listSchema=z.object({success:z.literal(true),items:z.array(z.object({id:z.uuid(),name:z.string(),code:z.string(),archived_at:z.string().nullable().optional()})),pagination:z.object({page:z.number(),limit:z.number(),total:z.number()})})
function ParentSelect({field,path}:{field:string;path:string}) {
 const [page,setPage]=useState(1)
 const q=useQuery({queryKey:['catalog',path,page,''],queryFn:async({signal})=>listSchema.parse((await apiClient.get(`/academic/${path}`,{params:{page,limit:20,search:''},signal})).data)})
 return <div><label className="block">{field.replace('_id','').replaceAll('_',' ')}<select name={field} className={input} required defaultValue=""><option value="">Select</option>{q.data?.items.map(i=><option key={i.id} value={i.id}>{i.name} ({i.code})</option>)}</select></label>{q.isError&&<p role="alert">{getApiErrorMessage(q.error)}</p>}<button type="button" disabled={page===1} onClick={()=>setPage(p=>p-1)}>Previous</button> <button type="button" disabled={!q.data||page*20>=q.data.pagination.total} onClick={()=>setPage(p=>p+1)}>Next</button></div>
}
function Catalog({config}:{config:typeof catalogs[number]}) {
 const qc=useQueryClient(); const [page,setPage]=useState(1); const [search,setSearch]=useState(''); const [editing,setEditing]=useState<{id:string;name:string;code:string}|null>(null); const [busy,setBusy]=useState(false); const [error,setError]=useState('')
 const q=useQuery({queryKey:['catalog',config.path,page,search],queryFn:async({signal})=>listSchema.parse((await apiClient.get(`/academic/${config.path}`,{params:{page,limit:20,search},signal})).data)})
 async function save(e:FormEvent<HTMLFormElement>){e.preventDefault(); const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));setBusy(true);setError('');try{if(editing)await apiClient.patch(`/academic/${config.path}/${editing.id}`,data);else await apiClient.post(`/academic/${config.path}`,data);form.reset();setEditing(null);await qc.invalidateQueries({queryKey:['catalog',config.path]})}catch(err){setError(getApiErrorMessage(err))}finally{setBusy(false)}}
 async function archive(i:{id:string;archived_at?:string|null}){if(busy||!window.confirm(i.archived_at?'Restore academic year?':'Archive academic year and block new academic activity?'))return;setBusy(true);setError('');try{await apiClient.patch(`/academic/academic-years/${i.id}/archive`,{action:i.archived_at?'restore':'archive'});setEditing(null);await qc.invalidateQueries()}catch(err){setError(getApiErrorMessage(err))}finally{setBusy(false)}}
 async function remove(i:{id:string;name:string;code:string}) {
  if(busy || config.path==='academic-years')return;
  if(!window.confirm(`Permanently delete ${i.name} (${i.code})? Linked records cannot be deleted.`))return;
  setBusy(true);setError('');
  try {
   await apiClient.delete(`/academic/${config.path}/${i.id}`);
   if(editing?.id===i.id)setEditing(null);
   if(page>1&&q.data?.items.length===1)setPage(p=>p-1);
   await Promise.all([qc.invalidateQueries({queryKey:['catalog']}),qc.invalidateQueries({queryKey:['dashboard']})]);
  } catch(err){setError(getApiErrorMessage(err))} finally{setBusy(false)}
 }
 return <section className="space-y-4"><h1 className="text-2xl font-semibold">{config.label}</h1><form key={editing?.id??'new'} onSubmit={save} className={`${panel} space-y-3`}><h2>{editing?'Edit record':'Create record'}</h2><label className="block">Name<input name="name" className={input} required maxLength={120} defaultValue={editing?.name}/></label><label className="block">Code<input name="code" className={input} required maxLength={40} defaultValue={editing?.code}/></label>{!editing&&config.parents.map(([field,path])=><ParentSelect key={field} field={field} path={path}/>)}{error&&<p role="alert">{error}</p>}<button className={button} disabled={busy}>{busy?'Saving…':'Save'}</button> {editing&&<button type="button" disabled={busy} onClick={()=>setEditing(null)}>Cancel</button>}</form><div className={panel}><label>Search<input className={input} maxLength={120} value={search} onChange={e=>{setSearch(e.target.value);setPage(1)}}/></label>{q.isPending?<p>Loading…</p>:q.isError?<p role="alert">{getApiErrorMessage(q.error)}</p>:<><div className="overflow-x-auto"><table className="w-full text-left"><thead><tr><th>Name</th><th>Code</th><th>Action</th></tr></thead><tbody>{q.data.items.map(i=><tr key={i.id} className="border-t border-border"><td className="py-3">{i.name}</td><td>{i.code}</td><td><button disabled={busy} onClick={()=>setEditing(i)}>Edit</button> {config.path==='academic-years'&&<button type="button" className="ml-3" disabled={busy} onClick={()=>void archive(i)}>{i.archived_at?'Archived · Restore':'Active · Archive'}</button>}{config.path!=='academic-years'&&<button type="button" className="ml-3 text-destructive" disabled={busy} onClick={()=>void remove(i)}>Delete</button>}</td></tr>)}</tbody></table></div>{!q.data.items.length&&<p>No records found.</p>}<div className="flex justify-between"><button disabled={page===1} onClick={()=>setPage(p=>p-1)}>Previous</button><span>Page {page} · {q.data.pagination.total} records</span><button disabled={page*20>=q.data.pagination.total} onClick={()=>setPage(p=>p+1)}>Next</button></div></>}</div></section>
}
function Password(){const [error,setError]=useState('');const [busy,setBusy]=useState(false);async function save(e:FormEvent<HTMLFormElement>){e.preventDefault();const d=new FormData(e.currentTarget);setBusy(true);setError('');try{await authService.changePassword({current:String(d.get('current')),password:String(d.get('password'))})}catch(err){setError(getApiErrorMessage(err))}finally{setBusy(false)}}return <form className={`${panel} max-w-lg space-y-4`} onSubmit={save}><h1 className="text-xl font-semibold">Change password</h1><label className="block">Current password<input name="current" type="password" autoComplete="current-password" required className={input}/></label><label className="block">New password<input name="password" type="password" autoComplete="new-password" minLength={12} required className={input}/></label>{error&&<p role="alert">{error}</p>}<button className={button} disabled={busy}>Change password</button></form>}
function Workspace(){const auth=useAuth();const [menu,setMenu]=useState(false);if(!auth.user)return <Navigate to="/login" replace/>;const role=auth.user.role;const links=[['dashboard','Dashboard'],...(role==='admin'?[...catalogs.map(c=>[c.path,c.label]),...adminLinks]:[]),...remainingLinks.filter(([p])=>p!=='planner'||role==='student'),['appearance','Appearance'],['password','Change password']];return <div className="flex min-h-dvh flex-col"><header className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 border-b border-border bg-card p-3"><BrandLogo/><div className="flex items-center gap-2"><ThemeSwitcher/><button className={button} onClick={auth.logout}>Sign out</button></div></header><div className="flex flex-1 flex-col md:flex-row"><button className="p-3 text-left md:hidden" aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>Navigation</button><aside className={`${menu?'block':'hidden'} bg-slate-900 p-4 text-slate-200 md:block md:w-64 md:shrink-0`}><p className="mb-4 capitalize">{role} workspace</p><nav className="space-y-1">{links.map(([path,label])=><NavLink key={path} to={`/${role}/${path}`} onClick={()=>setMenu(false)} className={({isActive})=>`block rounded-lg p-2 ${isActive?'bg-blue-700 text-white':'hover:bg-slate-800'}`}>{label}</NavLink>)}</nav></aside><main className="min-w-0 flex-1 p-4 md:p-8"><Routes><Route path="dashboard" element={<Dashboard/>}/><Route path="appearance" element={<AppearancePage/>}/><Route path="password" element={<Password/>}/>{role==='admin'&&catalogs.map(c=><Route key={c.path} path={c.path} element={<Catalog key={c.path} config={c}/>}/>)}{role==='admin'&&adminLinks.map(([path])=><Route key={path} path={path} element={<Suspense fallback={<p>Loading module…</p>}><AdminModule key={path} path={path}/></Suspense>}/>)}{remainingLinks.filter(([p])=>p!=='planner'||role==='student').map(([path])=><Route key={path} path={path} element={<Suspense fallback={<p>Loading module…</p>}><RemainingModule key={path} path={path}/></Suspense>}/>)}<Route path="*" element={<p role="alert">Page not found or access denied.</p>}/></Routes></main></div><Footer/></div>}
function App(){const auth=useAuth();return <BrowserRouter><Routes><Route path="/login" element={auth.user?<Navigate to={`/${auth.user.role}/dashboard`} replace/>:<Login/>}/>{(['admin','faculty','student'] as const).map(role=><Route key={role} path={`/${role}/*`} element={!auth.user?<Navigate to="/login" replace/>:auth.user.role!==role?<Navigate to={`/${auth.user.role}/dashboard`} replace/>:<Workspace key={auth.user.id}/>}/>)}<Route path="*" element={<Navigate to={auth.user?`/${auth.user.role}/dashboard`:'/login'} replace/>}/></Routes></BrowserRouter>}
export default App
