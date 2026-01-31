import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { LogOut, AlertTriangle } from 'lucide-react';

interface LogoutConfirmationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  userType?: 'member' | 'employee';
}

export default function LogoutConfirmation({ 
  open, 
  onOpenChange, 
  onConfirm,
  userType = 'member' 
}: LogoutConfirmationProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-[340px] rounded-[16px] p-0 overflow-hidden border-0 shadow-2xl">
        {/* Header with Icon */}
        <div className="bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] px-6 pt-6 pb-4">
          <div className="w-[56px] h-[56px] bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
            <LogOut className="w-[28px] h-[28px] text-[#FF8A00]" />
          </div>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-center text-[#78350F] text-[20px]">
              Logout Confirmation
            </AlertDialogTitle>
          </AlertDialogHeader>
        </div>

        {/* Content */}
        <div className="px-6 py-5 bg-white">
          <AlertDialogDescription className="text-center text-[#718096] text-[14px] leading-relaxed mb-1">
            Are you sure you want to logout from your {userType === 'employee' ? 'employee' : 'member'} account?
          </AlertDialogDescription>
          <p className="text-center text-[#CBD5E0] text-[12px]">
            You'll need to login again to access the app.
          </p>
        </div>

        {/* Footer */}
        <AlertDialogFooter className="px-6 pb-6 bg-white flex-row gap-3 sm:flex-row">
          <AlertDialogCancel className="flex-1 mt-0 h-[44px] bg-[#F5F6F8] text-[#718096] border-0 hover:bg-[#ECEFF2] hover:text-[#39434F] rounded-[10px] font-medium text-[14px]">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction 
            onClick={onConfirm}
            className="flex-1 h-[44px] bg-[#DC2626] text-white hover:bg-[#B91C1C] rounded-[10px] font-semibold text-[14px] shadow-sm"
          >
            Yes, Logout
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
