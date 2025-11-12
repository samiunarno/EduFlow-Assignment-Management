import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  User,
  Info
} from 'lucide-react';
import Navbar from '../components/Navbar';
import { assignmentApi, Assignment, Submission } from '../api/assignmentApi';
import { useAuth } from '../hooks/useAuth';

const AssignmentDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [mySubmission, setMySubmission] = useState<Submission | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm();

  useEffect(() => {
    if (id) {
      loadAssignmentData();
    }
  }, [id]);

  const loadAssignmentData = async () => {
    if (!id) return;
    
    try {
      const assignmentData = await assignmentApi.getById(id);
      setAssignment(assignmentData);

      if (user?.role === 'student') {
        // Load student's submission
        const submission = await assignmentApi.getMySubmission(id);
        setMySubmission(submission);
      } else if (user?.role === 'monitor' || user?.role === 'admin') {
        // Load all submissions for monitors/admins
        const submissionsData = await assignmentApi.getSubmissions(id);
        setSubmissions(submissionsData);
      }
    } catch (error) {
      toast.error('Failed to load assignment details');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: any) => {
    if (!id || !data.pdf?.[0]) return;

    const file = data.pdf[0];
    
    // Validate file type
    if (file.type !== 'application/pdf') {
      toast.error('Only PDF files are allowed');
      return;
    }

    // Validate filename pattern (Chinese characters only)
    const filenameRegex = /^[\u4E00-\u9FFF]+\.pdf$/;
    if (!filenameRegex.test(file.name)) {
      toast.error('Filename must contain only Chinese characters and end with .pdf (e.g., 王小明.pdf)');
      return;
    }

    setUploading(true);
    try {
      await assignmentApi.submit(id, file);
      toast.success('Assignment submitted successfully! PDF has been emailed to the monitor.');
      loadAssignmentData();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit assignment');
    } finally {
      setUploading(false);
    }
  };

  const isDeadlinePassed = () => {
    if (!assignment) return false;
    return new Date(assignment.deadline) < new Date();
  };

  const getTimeUntilDeadline = () => {
    if (!assignment) return '';
    
    const now = new Date();
    const deadline = new Date(assignment.deadline);
    const diff = deadline.getTime() - now.getTime();
    
    if (diff < 0) return 'Past due';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) {
      return `${days} day${days !== 1 ? 's' : ''}, ${hours} hour${hours !== 1 ? 's' : ''} left`;
    } else if (hours > 0) {
      return `${hours} hour${hours !== 1 ? 's' : ''}, ${minutes} minute${minutes !== 1 ? 's' : ''} left`;
    } else {
      return `${minutes} minute${minutes !== 1 ? 's' : ''} left`;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (!assignment) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Assignment Not Found</h1>
            <button onClick={() => navigate('/dashboard')} className="btn-primary">
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Dashboard</span>
          </button>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{assignment.title}</h1>
                <p className="text-gray-600 text-lg mb-6">{assignment.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center space-x-2 text-gray-700">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Deadline</p>
                      <p className="text-sm">{new Date(assignment.deadline).toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-gray-700">
                    <Clock className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="font-medium">Time Remaining</p>
                      <p className={`text-sm ${isDeadlinePassed() ? 'text-red-600' : 'text-green-600'}`}>
                        {getTimeUntilDeadline()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Status Badge */}
              <div className={`px-4 py-2 rounded-full text-sm font-semibold ${
                mySubmission 
                  ? 'bg-green-100 text-green-800' 
                  : isDeadlinePassed() 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-yellow-100 text-yellow-800'
              }`}>
                {mySubmission ? 'Submitted' : isDeadlinePassed() ? 'Overdue' : 'Pending'}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Student Submission Section */}
        {user?.role === 'student' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card mb-8"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              {mySubmission ? 'Your Submission' : 'Submit Assignment'}
            </h2>
            
            {mySubmission ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="font-medium text-green-800">Assignment Submitted Successfully</span>
                </div>
                <div className="text-sm text-green-700 space-y-1">
                  <p><strong>Filename:</strong> {mySubmission.filename}</p>
                  <p><strong>Submitted:</strong> {new Date(mySubmission.uploadedAt).toLocaleString()}</p>
                  <p className="text-xs text-green-600 mt-2">
                    ✅ Your PDF has been emailed to the monitor and is being processed.
                  </p>
                </div>
              </div>
            ) : isDeadlinePassed() ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                  <span className="font-medium text-red-800">Deadline Passed</span>
                </div>
                <p className="text-sm text-red-700">
                  The submission deadline for this assignment has passed. You can no longer submit your work.
                </p>
              </div>
            ) : (
              <>
                {/* File Requirements */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start space-x-2">
                    <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div className="text-sm text-blue-800">
                      <p className="font-medium mb-2">File Requirements:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Only PDF files are accepted</li>
                        <li>Filename must contain only Chinese characters (e.g., 王小明.pdf)</li>
                        <li>You can only submit once per assignment</li>
                        <li>File will be emailed to the monitor automatically</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                {/* Upload Form */}
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select PDF File
                    </label>
                    <input
                      {...register('pdf', { required: 'Please select a PDF file' })}
                      type="file"
                      accept=".pdf"
                      className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                    />
                    {errors.pdf && (
                      <p className="mt-1 text-sm text-red-600">{errors.pdf.message as string}</p>
                    )}
                  </div>
                  
                  <button
                    type="submit"
                    disabled={uploading}
                    className="btn-primary flex items-center space-x-2"
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-4 w-4" />
                        <span>Submit Assignment</span>
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}

        {/* Monitor/Admin View - Submissions */}
        {(user?.role === 'monitor' || user?.role === 'admin') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Student Submissions ({submissions.length})
            </h2>
            
            {submissions.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No submissions yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {submissions.map((submission) => (
                  <div key={submission._id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-green-100 rounded-lg">
                          <FileText className="h-5 w-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{submission.filename}</p>
                          <p className="text-sm text-gray-600">
                            Submitted: {new Date(submission.uploadedAt).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold">
                          Emailed
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AssignmentDetail;