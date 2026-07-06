from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .serializers import Registerserializer,CategorySerializer,JobSerializer,ApplicationSerializer,Savedjobserializer,CompanySerializer,JobalertSerializer,EmployerProfileSerializer
from rest_framework import status
from .models import Category,Job,Application,SavedJob,Company,Jobalert,EmployerProfile
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import CustomTokenSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes

# Create your views here.


# Get views

@api_view(['GET'])
def EmployerProfileView(request):

    
    employer = EmployerProfile.objects.all()
    serializer =EmployerProfileSerializer(employer,many=True)

    return Response(serializer.data)


@api_view(['GET'])
def EmployerDashboard(request):

    Total_jobs_posted = Job.objects.count()
    Total_application_recieved =  Application.objects.count()

    return Response({
        'jobs_posted':Total_jobs_posted,
        'application_recieved':Total_application_recieved
    })

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def SeekerDashboard(request):

    application_count = Application.objects.filter(
        seeker=request.user
    ).count()

    savedjob_count = SavedJob.objects.filter(
        seeker=request.user
    ).count()

    return Response({
        "applications": application_count,
        "savedjobs": savedjob_count
    })

@api_view(['GET'])
def JobAlertView(request):

    jobalert = Jobalert.objects.all()
    serializer =JobalertSerializer(jobalert,many=True)

    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def SavedJobView(request):

    savedjob = SavedJob.objects.filter(seeker=request.user)
    serializer = Savedjobserializer(savedjob, many=True)

    return Response(serializer.data)

@api_view(['GET'])
def ApplicationView(request):

    application = Application.objects.all()
    serializer = ApplicationSerializer(application,many=True)
    
    return Response(serializer.data)


@api_view(['GET'])
def CategoryView(request):

    category = Category.objects.all()
    serializer = CategorySerializer(category,many=True)


    return Response(serializer.data)



@api_view(['GET'])
def CompanyView(request):

    company = Company.objects.all()
    serializer = CompanySerializer(company,many = True)

    return Response(serializer.data)

@api_view(['GET'])
def CompanySingleView(request,id):

    try:
        company = Company.objects.get(id=id)
        serializer = CompanySerializer(company)

        return Response(serializer.data)
    
    except Company.DoesNotExist:
        return Response('Job Not Found',status=status.HTTP_404_NOT_FOUND)
    


@api_view(['GET'])
def JobView(request):

    job = Job.objects.all()
    serializer = JobSerializer(job,many = True)

    return Response(serializer.data)

@api_view(['GET'])
def JobSingleView(request,id):

    try:
        job = Job.objects.get(id=id)
        serializer = JobSerializer(job)

        return Response(serializer.data)
    
    except Job.DoesNotExist:
        return Response('Job Not Found',status=status.HTTP_404_NOT_FOUND)
    
# Post views

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def JobalertAdd(request):

    keyword = request.data.get("keyword")
    category = request.data.get("category")
    location = request.data.get("location")

    if Jobalert.objects.filter(
        seeker=request.user,
        keyword=keyword,
        category_id=category,
        location=location
    ).exists():

        return Response(
            {"message": "This job alert already exists."},
            status=status.HTTP_400_BAD_REQUEST
        )

    serializer = JobalertSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(seeker=request.user)

        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
def CompanyAdd(request):

    serializer = CompanySerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()

        return Response(serializer.data,status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def EmployerProfileAdd(request):

    serializer = EmployerProfileSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()

        return Response(serializer.data,status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def SavedJobAdd(request):

    job_id = request.data.get("job")

    if SavedJob.objects.filter(
        seeker=request.user,
        job_id=job_id
    ).exists():

        return Response(
            {"message": "Job already saved."},
            status=status.HTTP_400_BAD_REQUEST
        )

    serializer = Savedjobserializer(data=request.data)

    if serializer.is_valid():
        serializer.save(seeker=request.user)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def ApplicationAdd(request):

    job_id = request.data.get("job")

    if Application.objects.filter(
        seeker=request.user,
        job_id=job_id
    ).exists():

        return Response(
            {"message": "You have already applied for this job."},
            status=status.HTTP_400_BAD_REQUEST
        )

    serializer = ApplicationSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save(
            seeker=request.user,
            status="in_review"
        )

        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)



@api_view(['POST'])
def Registerview(request):

    serializer = Registerserializer(data=request.data)
    if serializer.is_valid():
        serializer.save()

        return Response(serializer.data,status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)



@api_view(['POST'])
def CategoryAdd(request):

    serializer = CategorySerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()

        return Response(serializer.data,status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def  JobAdd(request):

    serializer = JobSerializer(data = request.data)
    if serializer.is_valid():
        serializer.save()

        return Response(serializer.data , status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)

# Put views

@api_view(['PUT'])
def ApplicationUpdate(request,id):

    try:
        application = Application.objects.get(id=id)
        serializer = ApplicationSerializer(application,data=request.data)
        if serializer.is_valid():
            serializer.save()

            return Response(serializer.data,status=status.HTTP_202_ACCEPTED)
        
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
        
    except Application.DoesNotExist:
       return Response('Application Not Found',status=status.HTTP_404_NOT_FOUND)


@api_view(['PUT'])
def JobUpdate(request,id):
    try:
        job = Job.objects.get(id=id)
        serializer = JobSerializer(job,data=request.data)
        if serializer.is_valid():
            serializer.save()

            return Response(serializer.data , status=status.HTTP_202_ACCEPTED)
    
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)
    
    except Job.DoesNotExist:
        return Response('Job Not Found',status=status.HTTP_404_NOT_FOUND)


# Delete views


@api_view(['DELETE'])
def SavedJobDelete(request,id):
    
    try:
        savedjob = SavedJob.objects.get(id=id)
        savedjob.delete()

        return Response('Deleted',status=status.HTTP_204_NO_CONTENT)
    
    except SavedJob.DoesNotExist:
        return Response('SavedJobs Not Found',status=status.HTTP_404_NOT_FOUND)
    


@api_view(['DELETE'])
def JobDelete(request,id):

    try:
        job = Job.objects.get(id=id)
        
        job.delete()

        return Response('Deleted',status=status.HTTP_204_NO_CONTENT)
    
    except Job.DoesNotExist:
        return Response('Job Not Found',status=status.HTTP_404_NOT_FOUND)


@api_view(['DELETE'])
def JobalertDelete(request,id):

    try:
        jobalert = Jobalert.objects.get(id=id)
        
        jobalert.delete()

        return Response('Deleted',status=status.HTTP_204_NO_CONTENT)
    
    except Jobalert.DoesNotExist:
        return Response('Job Not Found',status=status.HTTP_404_NOT_FOUND)



class CustomTokenView(TokenObtainPairView):
    serializer_class = CustomTokenSerializer