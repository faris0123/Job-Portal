from django.urls import path
from . import views

urlpatterns = [
    path('api/auth/register/',views.Registerview , name='register'),
    path('api/categories/',views.CategoryView),
    path('api/categories/add/',views.CategoryAdd),
    path('api/job/',views.JobView),
    path('api/job/<int:id>/singleview/',views.JobSingleView),
    path('api/job/add/',views.JobAdd),
    path('api/job/<int:id>/update/',views.JobUpdate),
    path('api/job/<int:id>/delete/',views.JobDelete),
    path('api/application/',views.ApplicationView),
    path('api/application/add/',views.ApplicationAdd),
    path('api/application/<int:id>/update/',views.ApplicationUpdate),
    path('api/savedjob/',views.SavedJobView),
    path('api/savedjob/add/',views.SavedJobAdd),
    path('api/savedjob/<int:id>/delete/',views.SavedJobDelete),
    path('api/dashboard/seeker/',views.SeekerDashboard),
    path('api/dashboard/employer/',views.EmployerDashboard),
    path('api/company/',views.CompanyView),
    path('api/company/<int:id>/singleview/',views.CompanySingleView),
    path('api/company/add/',views.CompanyAdd),
    path('api/jobalert/',views.JobAlertView),
    path('api/jobalert/add/',views.JobalertAdd),
    path('api/jobalert/<int:id>/delete/',views.JobalertDelete),
    path('api/employerprofile/',views.EmployerProfileView),
    path('api/employerprofile/add/',views.EmployerProfileAdd),
    

]